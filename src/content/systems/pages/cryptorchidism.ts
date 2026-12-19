import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cryptorchidism (undescended testis). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const cryptorchidism: TopicPage = {
  slug: "cryptorchidism",
  vignette: {
    text:
      "At his 6 to 8 week check a baby boy born at 35 weeks has a normal-looking penis and a well-formed left side of the scrotum containing a testis. The right side of the scrotum is small and empty. With warm hands the doctor feels a soft oval lump in the right groin that cannot be brought down into the scrotum.",
    question: "Where did this testis start its journey, and why does it matter if it stays where it is?",
    reveal:
      "A unilateral undescended testis, arrested in the inguinal canal. Testes form high on the back wall of the abdomen and normally reach the scrotum before birth; prematurity makes arrest more likely. Some descend in the first few months, so he is re-examined at 6 to 8 weeks and again at 4 to 5 months. If the testis is still not in the scrotum he is referred to a paediatric surgeon for orchidopexy around his first birthday, to protect fertility, lower and make detectable the later risk of cancer, and reduce the risk of torsion.",
  },
  summary: {
    beginner:
      "Before a boy is born his testicles move from inside the tummy down into the scrotum. Sometimes one or both stop on the way. Many come down by themselves in the first few months. If not, a small operation fixes the testicle in the scrotum, because a testicle left too warm inside the body makes fewer sperm later and has a higher chance of cancer.",
    student:
      "Cryptorchidism is a testis that is not in the scrotum and cannot be brought there: it lies along the normal line of descent (abdominal, inguinal or high scrotal). It affects a few per cent of term boys and many more preterm boys; some descend spontaneously in the first 3 months, few after that. Distinguish a retractile testis (can be brought to the base of the scrotum and stays; normal) and an ectopic testis (off the line of descent). Risks are subfertility, germ cell tumour, torsion and an associated inguinal hernia. Unilateral: re-examine and refer if still undescended at 4 to 5 months, with orchidopexy around 6 to 18 months of age. Bilateral impalpable testes, or undescended testis with hypospadias, need urgent senior review for a difference of sex development (DSD), including congenital adrenal hyperplasia.",
    advanced:
      "Descent has a transabdominal phase, driven by insulin-like peptide 3 acting on the gubernaculum with regression of the cranial suspensory ligament, and an androgen-dependent inguinoscrotal phase. Germ cell maturation in the first year (transformation of gonocytes) is impaired at core temperature, which is the rationale for early surgery. Orchidopexy improves fertility potential and lowers, but does not abolish, tumour risk, and the contralateral descended testis also carries a small excess risk, which suggests a shared developmental abnormality rather than position alone.",
  },
  normal: {
    beginner: "The testicles begin near the kidneys. In the last months of pregnancy they slide down through the groin into the scrotum, where it is a little cooler than the rest of the body.",
    student:
      "The testis descends from the posterior abdominal wall to the deep inguinal ring, then through the inguinal canal to the scrotum in the third trimester, guided by the gubernaculum and carrying a sleeve of peritoneum (the processus vaginalis) that later closes. Scrotal temperature is a few degrees below core, which spermatogenesis requires.",
    advanced: "The first phase depends on insulin-like peptide 3 from Leydig cells; the second on androgens, with a postnatal testosterone surge (mini-puberty) in the first months that supports late descent and germ cell maturation.",
  },
  keyPoints: [
    "Undescended: on the line of descent and cannot be brought into the scrotum. Retractile: comes down and stays; normal variant.",
    "Commoner in preterm and low birthweight boys; spontaneous descent is unlikely after 3 months.",
    "Still undescended at 4 to 5 months: refer to be seen by 6 months; orchidopexy around 6 to 18 months.",
    "Bilateral impalpable testes in a newborn: urgent senior review for a difference of sex development and congenital adrenal hyperplasia.",
    "Risks: subfertility, testicular cancer, torsion, inguinal hernia. Surgery lowers but does not remove the cancer risk.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Prematurity, low birthweight, family history",
      why: {
        beginner: "Descent finishes late in pregnancy, so babies born early or small are more often affected.",
        student: "Descent through the inguinal canal occurs in the third trimester. Risk rises with prematurity, low birthweight and a family history; rarer causes are disorders of androgen production or action and abdominal wall defects.",
      },
      claims: ["PAED-CRY-010"],
    },
    {
      id: "arrest",
      kind: "process",
      label: "Testicular descent arrests",
      from: [{ id: "risk", verb: "interrupt descent, so", type: "causes" }],
      why: {
        beginner: "The testicle stops somewhere along its normal path: inside the tummy, in the groin or just above the scrotum.",
        student: "Failure of the gubernacular or androgen-dependent phase leaves the testis intra-abdominal, in the inguinal canal or at the scrotal neck. An ectopic testis has left the normal path (for example the superficial inguinal pouch, perineum or thigh).",
      },
      claims: ["PAED-CRY-010"],
    },
    {
      id: "empty",
      kind: "sign",
      label: "Empty, underdeveloped hemiscrotum",
      from: [{ id: "arrest", verb: "is found on examination as", type: "reveals" }],
      why: {
        beginner: "One side of the scrotum is flat and empty. The testicle may be felt as a lump in the groin, or not felt at all.",
        student: "A hypoplastic hemiscrotum with a testis palpable in the groin (most cases) or impalpable (intra-abdominal, or absent after antenatal torsion). A retractile testis can be milked to the base of the scrotum and remains there.",
      },
      claims: ["PAED-CRY-010"],
    },
    {
      id: "heat",
      kind: "process",
      label: "Testis held at core body temperature",
      from: [{ id: "arrest", verb: "leaves the", type: "causes" }],
      predict: "The scrotum is a few degrees cooler than the abdomen. What would you expect to happen to sperm-producing cells kept at core temperature for years?",
      why: {
        beginner: "Inside the body the testicle is warmer than it should be, which harms the cells that will later make sperm.",
        student: "Germ cell maturation in infancy fails at higher temperature: germ cell numbers fall and seminiferous tubules fibrose progressively from the first year or two of life.",
      },
      claims: ["PAED-CRY-010"],
    },
    {
      id: "sperm",
      kind: "lab",
      label: "Low sperm count in adult life",
      from: [{ id: "heat", verb: "over years results in", type: "causes" }],
      why: {
        beginner: "As a man, he may have a low sperm count, especially if both testicles were affected.",
        student: "Semen analysis may show oligozoospermia or azoospermia. Paternity is reduced mainly after bilateral cryptorchidism; with a unilateral undescended testis it is close to normal. Leydig cell function and testosterone are usually preserved.",
      },
      claims: ["PAED-CRY-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Testicular germ cell tumour",
      from: [{ id: "heat", verb: "and abnormal development raise the risk of", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "A testicle that did not come down has a higher chance of developing cancer in adult life. Fixing it in the scrotum lowers the risk and lets him check it.",
        student: "Risk of germ cell tumour (classically seminoma) is several times the background rate. Earlier orchidopexy is associated with lower risk, and a scrotal testis can be self-examined. How much of the risk is due to position and how much to an underlying developmental abnormality is not settled.",
      },
      claims: ["PAED-CRY-010"],
    },
    {
      id: "torsion",
      kind: "complication",
      label: "Torsion and trauma",
      from: [{ id: "arrest", verb: "leaves the testis mobile and exposed, with risk of", type: "risk" }],
      why: {
        beginner: "A testicle in the groin can twist on its blood supply or be knocked against the pubic bone.",
        student: "An undescended testis is poorly fixed and may twist; torsion presents as a tender groin lump with an empty hemiscrotum and is easily missed.",
      },
      claims: ["PAED-CRY-010"],
    },
    {
      id: "hernia",
      kind: "sign",
      label: "Associated inguinal hernia",
      from: [{ id: "arrest", verb: "is often accompanied by a patent processus vaginalis, giving", type: "causes" }],
      why: {
        beginner: "The passage the testicle should have travelled through often stays open, so bowel can bulge into the groin.",
        student: "The processus vaginalis commonly remains patent with an undescended testis, giving an indirect inguinal hernia that is repaired at orchidopexy.",
      },
      claims: ["PAED-CRY-010"],
    },
  ],
  mindMap: [
    { label: "Empty scrotum", items: ["Undescended testis", "Retractile testis", "Ectopic testis", "Absent testis", "Difference of sex development"] },
    { label: "Risk factors", items: ["Prematurity", "Low birthweight", "Family history", "Hypospadias or other genital anomaly"] },
    { label: "Complications", items: ["Subfertility", "Germ cell tumour", "Torsion", "Inguinal hernia", "Psychological effects"] },
    { label: "Red flags", items: ["Bilateral impalpable testes", "Hypospadias with undescended testis", "Ambiguous genitalia", "Vomiting or collapse in the first weeks"] },
    { label: "Management", items: ["Re-examine at 6 to 8 weeks and 4 to 5 months", "Referral to paediatric surgery", "Orchidopexy", "Laparoscopy if impalpable", "Self-examination after puberty"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually no symptoms: found at the newborn or 6 to 8 week examination, or noticed by parents", node: "empty", presents: ["wellbeing-checks", "congenital-abnormalities"] },
      { text: "Groin swelling that comes and goes (inguinal hernia)", node: "hernia", presents: ["lump-in-groin"] },
      { text: "Sudden painful groin lump with an empty scrotum on that side: torsion of an undescended testis", node: "torsion", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "In adult life: difficulty conceiving, or a testicular lump", node: "sperm", presents: ["infertility-subfertility-presentation"] },
    ],
    signs: [
      { text: "Empty, small hemiscrotum; testis palpable in the groin and cannot be brought to the base of the scrotum", node: "empty", claims: ["PAED-CRY-010"] },
      { text: "Retractile testis: can be gently brought to the base of the scrotum and stays there without tension", node: "empty" },
      { text: "Bilateral impalpable testes, hypospadias or ambiguous genitalia: possible difference of sex development", node: "arrest", presents: ["congenital-abnormalities"], claims: ["PAED-CRY-001"] },
    ],
    labs: [
      { text: "None needed for a unilateral palpable undescended testis", node: "empty", claims: ["PAED-CRY-020"] },
      { text: "Reduced sperm count on semen analysis in adulthood, mainly after bilateral disease", node: "sperm" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination in a warm room with warm hands, child relaxed (supine, then cross-legged or squatting if older)",
        shows: {
          beginner: "Careful feeling tells whether the testicle is truly stuck or just pulled up by a muscle reflex.",
          student: "Sweep from the anterior superior iliac spine along the inguinal canal towards the scrotum. Record the position of each testis, whether it reaches the base of the scrotum and stays, and look for hypospadias and hernia. The diagnosis is clinical.",
        },
        node: "empty",
        claims: ["PAED-CRY-001"],
      },
    ],
    confirmatory: [
      { test: "Re-examination at the 6 to 8 week check and again at 4 to 5 months", shows: "Identifies testes that have descended spontaneously. Ultrasound is not routinely helpful: it does not reliably find or exclude an intra-abdominal testis and should not delay referral.", node: "arrest", claims: ["PAED-CRY-001"] },
      { test: "Bilateral impalpable testes or genital anomaly: urgent karyotype, 17-hydroxyprogesterone, electrolytes and glucose under senior paediatric and endocrine guidance", shows: "Looks for a difference of sex development; a virilised baby with congenital adrenal hyperplasia can have a salt-losing crisis in the first weeks.", node: "arrest", claims: ["PAED-CRY-020"] },
    ],
    definitive: [
      { test: "Examination under anaesthesia and diagnostic laparoscopy for an impalpable testis", shows: "Locates an intra-abdominal testis, or shows blind-ending vessels where the testis is absent, and allows treatment at the same sitting.", node: "arrest", claims: ["PAED-CRY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Bilateral impalpable testes at birth, or undescended testis with hypospadias or ambiguous genitalia: senior paediatric review within 24 hours; do not assign this as simple cryptorchidism", claims: ["PAED-CRY-001"] },
      { action: "Acutely painful groin swelling with an empty hemiscrotum: emergency surgical referral for possible torsion or incarcerated hernia", claims: ["PAED-CRY-020"] },
    ],
    firstLine: [
      { action: "Unilateral undescended testis at birth: explain, re-examine at 6 to 8 weeks and at 4 to 5 months", claims: ["PAED-CRY-001"] },
      { action: "Still undescended at 4 to 5 months: refer to a paediatric surgeon or urologist, to be seen by 6 months of age", claims: ["PAED-CRY-001"] },
      { action: "Retractile testis: reassure and re-examine yearly through childhood, because some ascend later", claims: ["PAED-CRY-001"] },
    ],
    definitive: [
      { action: "Orchidopexy around 6 to 18 months of age: the testis is mobilised, any hernia repaired and the testis fixed in a scrotal pouch", detail: { beginner: "A day-case operation brings the testicle down and stitches it into place.", student: "Early surgery aims to preserve germ cells, reduce torsion and tumour risk and allow later self-examination. Hormonal treatment to induce descent is not standard UK practice." }, claims: ["PAED-CRY-020"] },
      { action: "Intra-abdominal testis: laparoscopic orchidopexy, sometimes in two stages", claims: ["PAED-CRY-020"] },
    ],
    escalation: [
      { action: "Atrophic or abnormal testis, or first presentation after puberty with a normal contralateral testis: orchidectomy is considered because of tumour risk and little fertility benefit", claims: ["PAED-CRY-020"] },
      { action: "Long term: teach testicular self-examination from puberty; fertility assessment if needed", claims: ["PAED-CRY-001"] },
    ],
  },
  reasoning: [
    { answer: "The testes descend from the posterior abdominal wall through the inguinal canal into the cooler scrotum before birth." },
    { answer: "Descent arrests along the normal path, more often in preterm or small babies." },
    { answer: "A testis kept at core temperature loses germ cells, has a higher tumour risk, can twist, and often has a hernia alongside it." },
    { answer: "A symptomless empty hemiscrotum found at a routine baby check, with a testis felt in the groin or not felt at all." },
    { answer: "Retractile testis, ectopic testis, absent testis, and a difference of sex development when both are impalpable." },
    { answer: "Bilateral impalpable testes, associated hypospadias or ambiguous genitalia (urgent senior review), and a painful groin lump (torsion)." },
    { answer: "Wait briefly for spontaneous descent, then fix the testis in the scrotum in the first year or so while germ cells can still be protected." },
    { answer: "Both testes impalpable changes the question from surgery to diagnosis; an impalpable single testis needs laparoscopy; presentation after puberty shifts the balance towards removal." },
  ],
  twist: {
    change: "On the first day of life the same examination finds no testis on either side, in the scrotum or the groin, and the phallus is small with the urethral opening on its underside.",
    consequence: "This is no longer a surgical problem to watch. It may be a virilised baby with congenital adrenal hyperplasia or another difference of sex development: urgent senior review, karyotype and 17-hydroxyprogesterone, monitoring of sodium, potassium and glucose, and no statement of sex to the family until assessed by the specialist team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an undescended testis is brought into the scrotum in the first year or so of life rather than left until school age.",
      prompt: "Think about temperature, germ cells and what the surgeon can and cannot reverse.",
      keyPoints: ["Scrotum is cooler than the abdomen", "Germ cell maturation in infancy fails at core temperature", "Damage is progressive and not reversed by late surgery", "Scrotal position also reduces torsion risk and allows self-examination for tumour"],
      model: "Spermatogenic cells need a temperature a few degrees below core. In an undescended testis germ cell maturation fails during infancy and germ cell numbers fall progressively, so early orchidopexy gives the best chance of preserving fertility. Placing the testis in the scrotum also lowers the later tumour risk, makes any tumour palpable, and fixes a testis that could otherwise twist.",
      rule: "Germ cells are lost early, so fix early.",
    },
    q2: {
      kind: "recognition",
      stem: "A 4-year-old boy's mother says his right testicle 'disappears' in the cold. In a warm room both testes are in the scrotum; the right rises to the groin when the thigh is stroked, but can be brought back to the base of the scrotum and stays there.",
      prompt: "What is this, and what do you do?",
      keyPoints: ["Testis reaches the base of the scrotum", "Stays without tension", "Brisk cremasteric reflex", "Normal variant: reassure and review yearly"],
      model: "A retractile testis: a normally descended testis pulled up by an active cremasteric reflex. It can be brought to the base of the scrotum and remains there. No surgery is needed, but he is re-examined yearly because a small number ascend and then need orchidopexy.",
      answerLabel: "Retractile testis",
      rule: "Comes down and stays down: retractile.",
    },
    q3: {
      kind: "management",
      stem: "A term boy had a left undescended testis at birth. At 5 months the left testis is palpable in the inguinal canal and cannot be brought into the scrotum. The right testis and penis are normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer to a paediatric surgeon", why: "Correct. Spontaneous descent is unlikely after 3 months and surgery is planned for around the first birthday." },
        { text: "Re-examine at 1 year", why: "Delays referral beyond the point where descent is likely.", errorType: "threshold" },
        { text: "Request an ultrasound scan of the groin", why: "The testis is palpable; imaging adds nothing and delays referral.", errorType: "application" },
        { text: "Start human chorionic gonadotrophin injections", why: "Hormonal treatment is not standard UK practice.", errorType: "knowledge" },
        { text: "Reassure that it is a retractile testis", why: "A retractile testis can be brought to the base of the scrotum.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Persisting at 4 to 5 months means referral, to be seen by 6 months, with orchidopexy around 6 to 18 months.",
      rule: "Not down by 4 to 5 months: refer.",
    },
    q4: {
      kind: "investigation",
      stem: "A newborn has a normal-sized phallus with a normally placed urethral opening. No testis can be felt on either side in the scrotum or groins.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Urgent senior paediatric review with karyotype and 17-hydroxyprogesterone", why: "Correct. Bilateral impalpable testes may be a fully virilised 46,XX baby with congenital adrenal hyperplasia.", },
        { text: "Review at the 6 to 8 week check", why: "A salt-losing crisis could occur before then.", errorType: "sequencing" },
        { text: "Routine referral for bilateral orchidopexy at 1 year", why: "Assumes testes are present without establishing the diagnosis.", errorType: "application" },
        { text: "Ultrasound scan of the abdomen as the only test", why: "Does not reliably find testes and does not exclude an endocrine cause.", errorType: "knowledge" },
        { text: "Reassure that preterm testes descend late", why: "Bilateral impalpable gonads are a red flag at any gestation.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Bilateral impalpable testes are treated as a possible difference of sex development until proven otherwise.",
      rule: "No gonads felt on either side: think adrenal, urgently.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 9-month-old boy with a known right undescended testis awaiting surgery becomes irritable and vomits. There is a firm, tender, red swelling in the right groin and the right hemiscrotum is empty. The swelling does not reduce.",
      lead: "Which pair of diagnoses must be considered first?",
      options: [
        { text: "Torsion of the undescended testis or an incarcerated inguinal hernia", why: "Correct. Both are associated with an undescended testis and both need emergency surgery." },
        { text: "Inguinal lymphadenitis or a retractile testis", why: "Neither explains a tender irreducible lump with vomiting and a known undescended testis.", errorType: "discrimination" },
        { text: "Hydrocele or varicocele", why: "Both are scrotal and painless.", errorType: "knowledge" },
        { text: "Epididymo-orchitis or mumps orchitis", why: "Rare in infancy and would not be the first concern here.", errorType: "application" },
        { text: "Femoral hernia or saphena varix", why: "Not infant conditions.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A painful groin lump with an empty hemiscrotum is torsion of an undescended testis or an incarcerated hernia until proven otherwise.",
      rule: "Painful groin, empty scrotum: emergency.",
    },
  },
  levels: {
    "Prematurity, low birthweight, family history": { beginner: "Born early or small, or runs in the family" },
    "Testicular descent arrests": { beginner: "The testicle stops on its way down" },
    "Empty, underdeveloped hemiscrotum": { beginner: "One side of the scrotum is empty" },
    "Testis held at core body temperature": { beginner: "The testicle stays too warm" },
    "Low sperm count in adult life": { beginner: "Fewer sperm as an adult" },
    "Testicular germ cell tumour": { beginner: "Higher chance of testicular cancer" },
    "Torsion and trauma": { beginner: "The testicle can twist or be injured" },
    "Associated inguinal hernia": { beginner: "A groin hernia alongside" },
  },
  enquiry: {
    opening: "Bringing the testis down lowers the risk of cancer but does not return it to normal, and the other, normally placed testis carries a small extra risk too.",
    questions: [
      {
        question: "Is the cancer risk in cryptorchidism caused by the testis being in the wrong place, or by whatever stopped it descending?",
        status: "debated",
        answer: {
          beginner: "Probably both. Being too warm seems to matter, because early surgery lowers the risk. But some of the risk seems to be built into how the testicle developed before birth.",
          student: "Two explanations compete. The position hypothesis holds that heat and the abnormal environment damage germ cells, supported by lower tumour risk after earlier orchidopexy. The common-cause hypothesis holds that an abnormality of fetal testicular development causes both maldescent and tumour, supported by the small excess risk in the contralateral descended testis.",
          advanced: "The testicular dysgenesis concept groups cryptorchidism, hypospadias, impaired spermatogenesis and germ cell tumour as outcomes of disturbed fetal gonadal development, with persistence of immature germ cells as the proposed precursor of tumour. It remains a hypothesis: the size of the contralateral risk and the contribution of surgery timing vary between studies.",
        },
        discriminate: "If position were the whole cause, the contralateral testis would carry no excess risk and very early orchidopexy would return risk to baseline; long-term follow-up by age at surgery tests this.",
        limits: "Testicular cancer is uncommon and appears decades after surgery, so data come from registry studies with changing surgical practice over time.",
        claims: ["PAED-CRY-010"],
      },
    ],
  },
  sources: [S.cksUndescended, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-CRY-010", text: "Embryology and phases of testicular descent, the processus vaginalis, scrotal temperature and spermatogenesis, risk factors for cryptorchidism, the distinction between undescended, retractile, ectopic and absent testes, consequences for germ cells and fertility, the association with germ cell tumour, torsion and inguinal hernia, and hypotheses about the origin of tumour risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-CRY-001", text: "Undescended testes are checked at the newborn and 6 to 8 week examinations. Bilateral impalpable testes or a suspected difference of sex development at birth: urgent senior paediatric referral within 24 hours; bilateral impalpable at 6 to 8 weeks: seen within 48 hours. A palpable but undescended testis is re-examined at 6 to 8 weeks and at 4 to 5 months; if still undescended, refer to paediatric surgery or urology to be seen by 6 months. Retractile testes: yearly review until after puberty because of ascent risk. Teach testicular self-examination from puberty. Up to 30% are bilateral and about 80% are palpable.", source: "nice-cks-undescended-testes", locator: "Summary", review: "unreviewed" },
    { id: "PAED-CRY-020", text: "Orchidopexy around 6 to 18 months of age; laparoscopy for an impalpable testis; karyotype and 17-hydroxyprogesterone for bilateral impalpable testes; emergency referral for a painful groin swelling; orchidectomy considered for an atrophic testis or after puberty; spontaneous descent unlikely after the first few months. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
