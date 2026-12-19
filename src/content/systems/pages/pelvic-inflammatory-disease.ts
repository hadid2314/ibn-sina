import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pelvic inflammatory disease. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked
 * against NICE, BASHH or other UK guidance.
 */
export const pelvicInflammatoryDisease: TopicPage = {
  slug: "pelvic-inflammatory-disease",
  vignette: {
    text:
      "A 22-year-old woman has had a week of dull pain low on both sides of her abdomen, pain deep inside during sex and a new yellowish vaginal discharge. She bled a little after intercourse twice. She has a new partner and uses the combined pill. Her temperature is 38.1 °C. On bimanual examination, moving the cervix is very tender and both adnexa are tender. A urine pregnancy test is negative.",
    question: "Why is treatment started today, before any swab result is back?",
    reveal:
      "Pelvic inflammatory disease. Infection has climbed from the cervix into the uterus and tubes. Each day of inflammation adds to the risk of tubal scarring, and swabs are often negative even when the diagnosis is right, so the clinical picture is enough to start broad antibiotics that cover gonorrhoea, chlamydia and anaerobes. Test for sexually transmitted infections, treat partners, and review within a few days.",
  },
  summary: {
    beginner:
      "Pelvic inflammatory disease is an infection that climbs from the vagina and neck of the womb up into the womb, tubes and ovaries. It causes low tummy pain, pain during sex, discharge and sometimes fever. It often starts with a sexually transmitted infection. Antibiotics are started early because scarring of the tubes can cause infertility, pregnancy in the tube and long-term pain.",
    student:
      "Pelvic inflammatory disease (PID) is ascending infection of the upper genital tract: endometritis, salpingitis, oophoritis, tubo-ovarian abscess and pelvic peritonitis. Causes: Chlamydia trachomatis, Neisseria gonorrhoeae, Mycoplasma genitalium and mixed vaginal anaerobes; often no organism is found. Features: bilateral lower abdominal pain, deep dyspareunia, abnormal discharge, intermenstrual or postcoital bleeding, fever, cervical motion and adnexal tenderness. Always do a pregnancy test. Take nucleic acid amplification tests (NAATs) for chlamydia and gonorrhoea, but a negative result does not exclude PID. Keep a low threshold for empirical treatment: typically intramuscular ceftriaxone with oral doxycycline and metronidazole for 14 days. Admit if systemically unwell, pregnant, an abscess is suspected or oral treatment fails. Treat partners. Complications: tubal factor infertility, ectopic pregnancy, chronic pelvic pain, perihepatitis (Fitz-Hugh-Curtis syndrome).",
    advanced:
      "The simple model of one sexually transmitted organism ascending is incomplete. In many cases no gonococcus or chlamydia is found and the upper tract flora is polymicrobial, resembling bacterial vaginosis. Much tubal damage follows subclinical infection that never produced the textbook picture, and the degree of scarring relates more to the host inflammatory response and repeated episodes than to the severity of symptoms. Clinical diagnosis is therefore neither sensitive nor specific, which is why treatment thresholds are deliberately low.",
  },
  normal: {
    beginner:
      "The neck of the womb is plugged with thick mucus that keeps germs in the vagina from climbing up. The womb and tubes above it are normally free of infection, and the fine hairs lining the tubes sweep the egg towards the womb.",
    student:
      "The endocervical canal, its mucus plug and local immunity separate the colonised vagina from the upper tract. Lactobacilli keep vaginal pH low. The fallopian tube has a ciliated, secretory epithelium whose coordinated beat and peristalsis transport gametes and the embryo.",
    advanced:
      "The barrier is leakiest around menstruation, when the mucus thins and retrograde flow occurs, and after instrumentation of the uterus. The tubal epithelium has little capacity to regenerate cilia after inflammatory injury, so function can be lost even when the tube is still patent.",
  },
  keyPoints: [
    "Lower abdominal pain with cervical motion or adnexal tenderness in a sexually active woman: treat as PID.",
    "Always do a pregnancy test: ectopic pregnancy is the diagnosis not to miss.",
    "Negative swabs do not exclude PID; do not wait for results before treating.",
    "Antibiotics cover gonorrhoea, chlamydia and anaerobes for 14 days.",
    "Delay raises the risk of infertility, ectopic pregnancy and chronic pelvic pain.",
    "Treat current partners and advise no sex until both have finished treatment.",
  ],
  mechanism: [
    {
      id: "infection",
      kind: "trigger",
      label: "Cervical infection: chlamydia, gonorrhoea, anaerobes",
      why: {
        beginner: "Germs passed on during sex, or an overgrowth of vaginal germs, settle at the neck of the womb. Often there are no symptoms at this stage.",
        student: "Risk rises with age under 25, a new or multiple partners, no barrier contraception, previous infection and recent instrumentation of the uterus (insertion of an intrauterine device, termination, hysteroscopy).",
      },
      claims: ["GYN-PID-010"],
    },
    {
      id: "ascent",
      kind: "process",
      label: "Organisms ascend through the cervix",
      from: [{ id: "infection", verb: "breaches the cervical barrier and", type: "causes" }],
      why: {
        beginner: "The germs get past the mucus plug and climb into the womb and tubes.",
        student: "Ascent is easier around menstruation and after procedures. Endometritis comes first, then salpingitis.",
      },
      claims: ["GYN-PID-010"],
    },
    {
      id: "salpingitis",
      kind: "process",
      label: "Endometritis and salpingitis",
      from: [{ id: "ascent", verb: "inflames", type: "causes" }],
      predict: "The tubes hang free in the pelvis next to the peritoneum. What will the patient feel when the cervix is moved on examination?",
      why: {
        beginner: "The lining of the womb and the tubes become swollen, red and full of pus.",
        student: "Neutrophil infiltration, oedema and loss of ciliated cells. Pus can leak from the fimbrial end onto the ovary and pelvic peritoneum.",
      },
      claims: ["GYN-PID-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Bilateral lower abdominal pain, deep dyspareunia",
      from: [{ id: "salpingitis", verb: "irritates the pelvic peritoneum, felt as", type: "causes" }],
      why: {
        beginner: "The inflamed tubes and lining hurt, on both sides, and hurt more when they are pushed during sex.",
        student: "Usually bilateral and of gradual onset. Endometritis and cervicitis add discharge and intermenstrual or postcoital bleeding.",
      },
      claims: ["GYN-PID-010"],
    },
    {
      id: "excitation",
      kind: "sign",
      label: "Cervical motion and adnexal tenderness",
      from: [{ id: "salpingitis", verb: "is shown on bimanual examination by", type: "reveals" }],
      why: {
        beginner: "Moving the neck of the womb pulls on the sore tubes, so the examination is painful.",
        student: "Moving the cervix stretches inflamed adnexa and peritoneum. Fever above 38 °C and mucopurulent cervical discharge support the diagnosis.",
      },
      claims: ["GYN-PID-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised CRP; NAAT may be positive",
      from: [{ id: "salpingitis", verb: "may be supported by", type: "reveals" }],
      why: {
        beginner: "Blood tests can show inflammation and swabs can find the germ, but both can be normal.",
        student: "C-reactive protein (CRP) and white cell count rise in more severe disease. NAATs for chlamydia and gonorrhoea are negative in many true cases. Absence of pus cells on a vaginal smear makes PID less likely.",
      },
      claims: ["GYN-PID-020"],
    },
    {
      id: "abscess",
      kind: "complication",
      label: "Tubo-ovarian abscess and pelvic peritonitis",
      from: [{ id: "salpingitis", verb: "if pus is walled off forms", type: "risk" }],
      why: {
        beginner: "Pus can collect into a pocket around the tube and ovary. This makes the person very unwell and may need draining.",
        student: "An inflammatory mass of tube, ovary and bowel. Suspect with high fever, an adnexal mass or failure to improve on antibiotics. Rupture causes generalised peritonitis and sepsis.",
      },
      claims: ["GYN-PID-010"],
    },
    {
      id: "scarring",
      kind: "complication",
      label: "Tubal scarring: infertility, ectopic pregnancy, chronic pain",
      from: [{ id: "salpingitis", verb: "heals with fibrosis, causing", type: "risk" }],
      why: {
        beginner: "The tubes heal with scars. A blocked tube stops egg and sperm meeting; a damaged one can trap an early pregnancy; scar bands can cause lasting pain.",
        student: "Loss of cilia, intraluminal adhesions, hydrosalpinx and peritubal adhesions. Risk rises with each episode and with delayed treatment.",
      },
      claims: ["GYN-PID-010"],
    },
    {
      id: "perihepatitis",
      kind: "complication",
      label: "Perihepatitis (Fitz-Hugh-Curtis syndrome)",
      from: [{ id: "salpingitis", verb: "can spread along the peritoneum to cause", type: "risk" }],
      why: {
        beginner: "Infection can track up to the covering of the liver and cause pain under the right ribs.",
        student: "Inflammation of the liver capsule with right upper quadrant pleuritic pain, sometimes referred to the shoulder; liver function tests are usually normal. Adhesions between capsule and abdominal wall may be seen at laparoscopy.",
      },
      claims: ["GYN-PID-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Chlamydia trachomatis", "Neisseria gonorrhoeae", "Mycoplasma genitalium", "Vaginal anaerobes", "Often none identified"] },
    { label: "Risk factors", items: ["Age under 25", "New or multiple partners", "No barrier contraception", "Previous sexually transmitted infection", "Recent uterine instrumentation"] },
    { label: "Features", items: ["Bilateral lower abdominal pain", "Deep dyspareunia", "Abnormal discharge", "Intermenstrual or postcoital bleeding", "Fever", "Cervical motion tenderness"] },
    { label: "Differentials", items: ["Ectopic pregnancy", "Appendicitis", "Ovarian cyst accident", "Endometriosis", "Urinary tract infection", "Irritable bowel syndrome"] },
    { label: "Complications", items: ["Tubo-ovarian abscess", "Tubal factor infertility", "Ectopic pregnancy", "Chronic pelvic pain", "Perihepatitis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Lower abdominal pain, usually on both sides", node: "pain", presents: ["pelvic-pain", "abdominal-pain"] },
      { text: "Deep pain during intercourse", node: "pain", presents: ["painful-sexual-intercourse"] },
      { text: "Abnormal vaginal discharge", node: "infection", presents: ["vaginal-discharge"] },
      { text: "Bleeding between periods or after sex, or heavier periods", node: "salpingitis", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Fever and feeling unwell; many cases are mild or silent", node: "salpingitis", presents: ["fever"] },
      { text: "Right upper quadrant pain worse on breathing in", node: "perihepatitis" },
    ],
    signs: [
      { text: "Cervical motion tenderness and adnexal tenderness on bimanual examination", node: "excitation" },
      { text: "Mucopurulent cervical discharge or a cervix that bleeds on contact", node: "infection" },
      { text: "Lower abdominal tenderness; temperature above 38 °C in more severe disease", node: "salpingitis" },
      { text: "Tender adnexal mass with high fever", node: "abscess", presents: ["pelvic-mass"] },
    ],
    labs: [
      { text: "Negative pregnancy test", node: "pain", claims: ["GYN-PID-020"] },
      { text: "NAAT positive for chlamydia or gonorrhoea in some; negative does not exclude", node: "tests", claims: ["GYN-PID-020"] },
      { text: "Raised CRP and white cell count in moderate or severe disease", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine pregnancy test",
        shows: {
          beginner: "A pregnancy in the tube can look just like this and is dangerous, so it is ruled out first.",
          student: "Excludes ectopic pregnancy, the key differential, and guides antibiotic choice and the need for admission.",
        },
        node: "pain",
        claims: ["GYN-PID-001"],
      },
      {
        test: "Vulvovaginal or endocervical NAAT for chlamydia and gonorrhoea (and Mycoplasma genitalium where available); gonorrhoea culture if positive",
        shows: "Supports the diagnosis and guides partner treatment. A negative result does not exclude PID.",
        node: "tests",
        claims: ["GYN-PID-001"],
      },
      { test: "Blood tests for HIV and syphilis; urinalysis", shows: "Screens for other sexually transmitted infections and for a urinary cause of pain.", node: "infection", claims: ["GYN-PID-001"] },
    ],
    confirmatory: [
      { test: "CRP, full blood count and temperature", shows: "Mark severity and help follow response; normal values do not exclude mild disease.", node: "tests", claims: ["GYN-PID-001", "GYN-PID-020"] },
      { test: "Transvaginal ultrasound", shows: "Looks for a tubo-ovarian abscess or hydrosalpinx and for other causes of pain. Often normal in uncomplicated PID.", node: "abscess", claims: ["GYN-PID-020"] },
    ],
    definitive: [
      { test: "Diagnostic laparoscopy", shows: "Direct view of inflamed tubes, pus and adhesions. Reserved for diagnostic doubt or failure to respond; not needed for most women.", node: "salpingitis", claims: ["GYN-PID-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Start empirical antibiotics as soon as PID is suspected, without waiting for swab results; give analgesia", claims: ["GYN-PID-001"] },
      { action: "Admit for intravenous antibiotics if there are signs of sepsis, pregnancy, suspected tubo-ovarian abscess, a surgical emergency cannot be excluded, or oral treatment is not tolerated or has failed", claims: ["GYN-PID-001", "GYN-PID-020"] },
    ],
    firstLine: [
      {
        action: "Outpatient regimen covering gonorrhoea, chlamydia and anaerobes: a single intramuscular dose of ceftriaxone, then oral doxycycline and metronidazole for 14 days",
        detail: "Alternative oral regimens exist (for example a fluoroquinolone-based course) but are avoided where gonorrhoea is likely because of resistance. Follow local sexual health guidance.",
        claims: ["GYN-PID-020"],
      },
      { action: "Advise no sexual intercourse until the woman and her partner have completed treatment; trace and treat current partners empirically", claims: ["GYN-PID-001"] },
    ],
    definitive: [
      { action: "Review at about 72 hours: if no clear improvement, reconsider the diagnosis, arrange imaging and consider admission", claims: ["GYN-PID-001"] },
      { action: "Intrauterine device in place: it can usually stay; consider removal if there is no response within about 72 hours, with emergency contraception if needed", claims: ["GYN-PID-020"] },
      { action: "Explain the risks to future fertility and of ectopic pregnancy, the value of condoms, and offer full sexual health screening", claims: ["GYN-PID-001", "GYN-PID-020"] },
    ],
    escalation: [
      { action: "Tubo-ovarian abscess not settling on intravenous antibiotics: image-guided or laparoscopic drainage; ruptured abscess with peritonitis needs emergency surgery", claims: ["GYN-PID-020"] },
    ],
  },
  reasoning: [
    { answer: "The cervix and its mucus keep vaginal organisms out of a sterile upper tract; ciliated tubes carry egg and embryo." },
    { answer: "Sexually acquired or vaginal organisms breach the cervix and ascend to infect the endometrium and tubes." },
    { answer: "Inflammation spills onto ovary and peritoneum, may form an abscess, and heals with scarring that blocks or distorts the tubes." },
    { answer: "Bilateral lower abdominal pain, deep dyspareunia, discharge and abnormal bleeding, with cervical motion and adnexal tenderness; often mild." },
    { answer: "Ectopic pregnancy, appendicitis, ovarian cyst torsion or rupture, endometriosis, urinary tract infection, functional bowel pain." },
    { answer: "Positive pregnancy test, sepsis, a tender adnexal mass, peritonism or no improvement by about 72 hours." },
    { answer: "Treat early on clinical suspicion with broad antibiotics, because waiting for proof costs tubal function; treat partners to stop reinfection." },
    { answer: "Pregnancy, an abscess, severe illness or failed oral treatment move care to hospital, intravenous therapy and possibly drainage." },
  ],
  twist: {
    change: "The same woman's urine pregnancy test is positive.",
    consequence: "Ectopic pregnancy now leads the differential: she needs urgent early pregnancy assessment with transvaginal ultrasound and serum hCG. PID is uncommon in pregnancy, and if it is diagnosed she is admitted and antibiotics that are unsafe in pregnancy, such as doxycycline, are avoided.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an infection of the cervix can lead, years later, to an ectopic pregnancy.",
      prompt: "Follow the organism upwards and then follow the healing.",
      keyPoints: ["Organisms ascend through the cervix", "Salpingitis destroys ciliated epithelium", "Healing leaves intraluminal and peritubal adhesions", "Embryo transport is slowed or blocked so it implants in the tube"],
      model: "Organisms breach the cervical barrier and ascend to the tubes. Salpingitis destroys ciliated cells and heals by fibrosis, leaving a narrowed, distorted tube with poor transport. Sperm may still reach the egg, but the embryo is not carried to the uterus in time and implants in the tube.",
      rule: "Infection ascends; scarring stays.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old has three days of bilateral lower abdominal pain, deep dyspareunia and postcoital bleeding. She is tender on moving the cervix. Pregnancy test negative. Her chlamydia and gonorrhoea NAATs come back negative two days later and she is improving on antibiotics.",
      prompt: "What is the diagnosis, and should the antibiotics be stopped?",
      keyPoints: ["Clinical diagnosis", "Negative swabs do not exclude it", "Complete the full course", "Partner still needs treating"],
      model: "Pelvic inflammatory disease. It is a clinical diagnosis and swabs are negative in many true cases, so she completes the 14-day course and her partner is still treated.",
      answerLabel: "Pelvic inflammatory disease",
      rule: "Negative swabs do not undo the diagnosis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 21-year-old attends with lower abdominal pain, discharge and cervical motion tenderness. Her last period was five weeks ago.",
      lead: "Which test must be done first?",
      options: [
        { text: "Urine pregnancy test", why: "Correct. Ectopic pregnancy must be excluded in any woman of reproductive age with pelvic pain." },
        { text: "Transvaginal ultrasound", why: "Useful later, but cannot be interpreted without knowing whether she is pregnant.", errorType: "sequencing" },
        { text: "Diagnostic laparoscopy", why: "Invasive and reserved for diagnostic doubt.", errorType: "sequencing" },
        { text: "High vaginal swab for culture", why: "Low yield for the causative organisms and does not address the dangerous differential.", errorType: "knowledge" },
        { text: "CA-125", why: "A non-specific marker with no role here.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Pelvic pain in a woman of reproductive age: pregnancy test before anything else.",
      rule: "Pelvic pain: pregnancy test first.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 23-year-old who is otherwise well has clinical PID. Pregnancy test is negative. Swabs have been taken and results will take three days.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Start intramuscular ceftriaxone with oral doxycycline and metronidazole now", why: "Correct. Empirical broad cover is started on clinical suspicion." },
        { text: "Wait for swab results and treat the organism found", why: "Delay increases tubal damage and swabs are often negative.", errorType: "sequencing" },
        { text: "Oral doxycycline alone for 7 days", why: "Treats uncomplicated chlamydia but does not cover gonorrhoea or anaerobes and is too short.", errorType: "knowledge" },
        { text: "Admit for laparoscopy", why: "Not needed in a well woman with a clear clinical picture.", errorType: "application" },
        { text: "Oral metronidazole alone for 7 days", why: "Treats bacterial vaginosis, not upper tract infection.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Low threshold for empirical treatment covering gonorrhoea, chlamydia and anaerobes for 14 days.",
      rule: "Suspect it, treat it.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 26-year-old being treated for PID develops sharp right upper quadrant pain that is worse on deep breathing and felt in the right shoulder. Liver function tests are normal.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Perihepatitis (Fitz-Hugh-Curtis syndrome)", why: "Correct. Inflammation of the liver capsule complicating PID." },
        { text: "Acute cholecystitis", why: "Possible in general, but the setting, pleuritic character and normal tests point to the capsule.", errorType: "discrimination" },
        { text: "Pulmonary embolism", why: "Pleuritic pain occurs, but it does not explain the link to pelvic infection and the upper abdominal site.", errorType: "discrimination" },
        { text: "Viral hepatitis", why: "Would raise transaminases.", errorType: "reading" },
        { text: "Drug-induced liver injury from doxycycline", why: "Would show abnormal liver tests rather than capsular pain.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Pleuritic right upper quadrant pain with pelvic infection and normal liver tests is perihepatitis.",
      rule: "PID plus right upper quadrant pain: liver capsule.",
    },
  },
  levels: {
    "Cervical infection: chlamydia, gonorrhoea, anaerobes": { beginner: "Germs settle at the neck of the womb" },
    "Organisms ascend through the cervix": { beginner: "Germs climb into the womb" },
    "Endometritis and salpingitis": { beginner: "Womb lining and tubes become inflamed" },
    "Bilateral lower abdominal pain, deep dyspareunia": { beginner: "Low tummy pain and pain during sex" },
    "Cervical motion and adnexal tenderness": { beginner: "Painful internal examination" },
    "Raised CRP; NAAT may be positive": { beginner: "Tests may show inflammation or the germ" },
    "Tubo-ovarian abscess and pelvic peritonitis": { beginner: "A pocket of pus by the tube and ovary" },
    "Tubal scarring: infertility, ectopic pregnancy, chronic pain": { beginner: "Scarred tubes: trouble conceiving, tubal pregnancy, lasting pain" },
    "Perihepatitis (Fitz-Hugh-Curtis syndrome)": { beginner: "Inflammation around the liver" },
  },
  enquiry: {
    opening: "Many women found to have blocked tubes cannot remember ever being ill.",
    questions: [
      {
        question: "Why does tubal damage so often follow infection that caused few or no symptoms?",
        status: "emerging",
        answer: {
          beginner: "Some germs, especially chlamydia, cause a slow, quiet inflammation. It does not hurt much, so it goes untreated, and the scarring builds up unnoticed.",
          student: "Chlamydial infection is frequently asymptomatic and can persist. Tubal injury seems to be driven largely by the host immune response to persistent or repeated infection rather than by direct tissue destruction, so symptom severity is a poor guide to damage.",
          advanced: "Proposed mechanisms include cytokine-mediated injury from infected epithelial cells and a delayed-type response to conserved chlamydial antigens on re-exposure. How much infertility is attributable to chlamydia, and how much screening programmes reduce it, remains debated because most infections never ascend.",
        },
        discriminate: "Do women with repeated treated infections have more tubal damage than women with one prolonged untreated infection of similar total duration?",
        limits: "Natural history cannot be studied by leaving infection untreated, so estimates of progression rest on older cohorts and modelling.",
        claims: ["GYN-PID-010"],
      },
    ],
  },
  sources: [S.cksPID, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-PID-010", text: "Ascending polymicrobial infection from the cervix; risk factors; endometritis, salpingitis, tubo-ovarian abscess and perihepatitis; clinical features including cervical motion tenderness; tubal scarring with infertility, ectopic pregnancy and chronic pelvic pain; subclinical infection and immune-mediated tubal injury. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-PID-001", text: "PID is upper genital tract infection, commonly but not only from chlamydia, gonorrhoea or Mycoplasma genitalium, often mixed. Risk factors include age under 25, no barrier contraception, previous PID or STI, new or multiple partners and uterine instrumentation. Complications include ectopic pregnancy, tubal infertility and chronic pelvic pain. Diagnosis is clinical (lower abdominal, adnexal, cervical motion or uterine tenderness); investigations by judgement include a pregnancy test, STI swabs, inflammatory markers and HIV and syphilis serology. Admit urgently if pregnant, ectopic suspected, severe complication, systemically unwell or primary care management not possible. Start empirical antibiotics as soon as a working diagnosis is made, before results. Abstain until she and partners have finished treatment, are symptom-free and have had any test of cure. Review within 72 hours; screen and treat partners.", source: "nice-cks-pelvic-inflammatory-disease", locator: "CKS Pelvic inflammatory disease: Summary", review: "unreviewed" },
    { id: "GYN-PID-020", text: "Transvaginal ultrasound and laparoscopy; outpatient regimen of intramuscular ceftriaxone then doxycycline and metronidazole for 14 days (regimen not read in CKS prescribing pages); intrauterine device management; drainage or surgery for tubo-ovarian abscess. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
