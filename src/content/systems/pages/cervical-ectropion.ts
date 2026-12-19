import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cervical ectropion. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const cervicalEctropion: TopicPage = {
  slug: "cervical-ectropion",
  vignette: {
    text:
      "A 21-year-old woman who has taken the combined oral contraceptive pill for two years notices light spotting after sex and more clear, mucoid discharge than she used to have. She has no pain. On speculum examination there is a symmetrical, red, velvety ring around the cervical os that bleeds slightly when a swab touches it. The cervix is smooth and regular.",
    question: "Why does part of her cervix look red, and why does it bleed on contact?",
    reveal:
      "A cervical ectropion. Oestrogen has enlarged the cervix so that the canal's single-layered glandular lining is turned outwards onto the visible surface. The lining is thin, so the blood vessels beneath show through as red and bleed when touched, and its glands make extra mucus. It is a normal variant. Test for chlamydia, make sure screening is up to date if she is eligible, and reassure; treat only if symptoms are troublesome.",
  },
  summary: {
    beginner:
      "The cervix has a soft, red, mucus-making lining inside its canal and a tougher pink lining outside. In an ectropion some of the inner lining sits on the outside, where it can be seen as a red patch. It is harmless and common in young women, in pregnancy and on the combined pill. It can cause more discharge or spotting after sex. Most need no treatment.",
    student:
      "Cervical ectropion (formerly 'erosion', a misnomer because nothing is eroded) is eversion of endocervical columnar epithelium onto the ectocervix. It is driven by oestrogen: puberty, pregnancy and combined hormonal contraception. It appears as a red, velvety area around the os. Most are asymptomatic; some cause increased mucoid discharge and postcoital bleeding. It is benign and not premalignant, but the same symptoms occur with cervicitis and cervical cancer, so examine the cervix, test for sexually transmitted infection (STI) and check screening status. Treat only if symptomatic: stop or change oestrogen-containing contraception, or ablate the area (cautery or cold coagulation) after infection and neoplasia have been excluded.",
    advanced:
      "Ectropion is the physiological process that creates the transformation zone: exposed columnar epithelium undergoes squamous metaplasia in the acidic vagina, and it is those metaplastic cells that human papillomavirus (HPV) infects. Exposed columnar epithelium is also the target tissue for Chlamydia trachomatis and Neisseria gonorrhoeae, which is one proposed reason young women are more susceptible to these infections, though the strength of that link is debated.",
  },
  normal: {
    beginner: "The outside of the cervix is covered in tough, pale pink, many-layered skin. The canal is lined by one layer of red, mucus-making cells. The two meet near the opening.",
    student:
      "Stratified squamous epithelium covers the ectocervix and columnar (glandular) epithelium lines the endocervical canal; they meet at the squamocolumnar junction, whose position changes with oestrogen through life.",
    advanced: "After the menopause the cervix shrinks and the junction retreats into the canal, which is why ectropion is rare then and why colposcopy can be unsatisfactory.",
  },
  keyPoints: [
    "Columnar epithelium everted onto the ectocervix: red, velvety, benign.",
    "Oestrogen states: puberty, pregnancy, combined hormonal contraception.",
    "Usually silent; can cause mucoid discharge and postcoital bleeding.",
    "Exclude infection and check cervical screening is up to date before treating.",
    "A cervix that looks irregular or ulcerated is not an ectropion: refer urgently.",
  ],
  mechanism: [
    {
      id: "oestrogen",
      kind: "trigger",
      label: "High oestrogen: puberty, pregnancy, combined pill",
      why: {
        beginner: "The hormone oestrogen makes the cervix grow.",
        student: "Oestrogen enlarges the cervical stroma. The commonest settings are adolescence, pregnancy and combined hormonal contraception.",
      },
      claims: ["GYN-ECT-010"],
    },
    {
      id: "eversion",
      kind: "process",
      label: "Cervix enlarges and the canal lining everts",
      from: [{ id: "oestrogen", verb: "swells the cervix, so", type: "causes" }],
      why: {
        beginner: "As the cervix swells, the lips of its opening roll outwards and carry the inner lining with them.",
        student: "The squamocolumnar junction moves out onto the ectocervix, leaving columnar epithelium exposed to the vagina.",
      },
      claims: ["GYN-ECT-010"],
    },
    {
      id: "columnar",
      kind: "process",
      label: "Thin columnar epithelium lies on the ectocervix",
      from: [{ id: "eversion", verb: "leaves", type: "causes" }],
      predict: "This lining is one cell thick with vessels just beneath and it makes mucus. What two symptoms would you expect?",
      why: {
        beginner: "The inner lining is only one cell thick and is made for producing mucus, not for friction.",
        student: "A single layer of mucus-secreting cells over a vascular stroma; fragile compared with stratified squamous epithelium.",
      },
      claims: ["GYN-ECT-010"],
    },
    {
      id: "red",
      kind: "sign",
      label: "Red velvety ring around the os",
      from: [{ id: "columnar", verb: "lets vessels show through as", type: "causes" }],
      why: {
        beginner: "Blood vessels show through the thin lining, so the patch looks red against the pink cervix.",
        student: "A sharply defined, symmetrical red area with a smooth or finely granular surface. The old name 'erosion' came from this appearance; there is no ulcer.",
      },
      claims: ["GYN-ECT-010"],
    },
    {
      id: "pcb",
      kind: "symptom",
      label: "Postcoital bleeding",
      from: [{ id: "columnar", verb: "is fragile on contact, causing", type: "causes" }],
      why: {
        beginner: "The thin lining bleeds a little when touched, for example during sex or when a sample is taken.",
        student: "Superficial vessels are easily traumatised. Bleeding is light. Contact bleeding during a screening sample is common.",
      },
      claims: ["GYN-ECT-010"],
    },
    {
      id: "discharge",
      kind: "symptom",
      label: "Increased clear mucoid discharge",
      from: [{ id: "columnar", verb: "has a larger secreting surface, causing", type: "causes" }],
      why: "More mucus-secreting epithelium is exposed. The discharge is clear or white and not offensive or itchy.",
      claims: ["GYN-ECT-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Negative infection tests and normal cervical screening",
      from: [{ id: "red", verb: "is accepted as benign only with", type: "reveals" }],
      why: {
        beginner: "Tests for infection are clear and the screening test is normal, which is what makes it safe to call the red patch harmless.",
        student: "Ectropion is a clinical diagnosis supported by negative chlamydia and gonorrhoea tests and up-to-date screening. There is no test 'for' ectropion.",
      },
      claims: ["GYN-ECT-020"],
    },
    {
      id: "metaplasia",
      kind: "compensation",
      label: "Squamous metaplasia forms the transformation zone",
      from: [{ id: "columnar", verb: "in the acidic vagina is replaced by", type: "compensates" }],
      why: {
        beginner: "Over time the body replaces the exposed thin lining with tough lining, and the patch shrinks on its own.",
        student: "Reserve cells differentiate into squamous epithelium. Glands that become covered over form Nabothian follicles. This is physiological.",
      },
      claims: ["GYN-ECT-010"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Risk of mislabelling cervicitis or cancer as ectropion",
      from: [{ id: "red", verb: "can be mimicked by, giving a", type: "risk" }],
      why: {
        beginner: "The ectropion itself does no harm. The danger is assuming a red, bleeding cervix is an ectropion when it is an infection or, rarely, a cancer.",
        student: "Ectropion is not premalignant. Chlamydial cervicitis gives a red, friable cervix with mucopurulent discharge, and an early cancer bleeds on contact. The metaplastic transformation zone is also where HPV-related neoplasia arises.",
      },
      claims: ["GYN-ECT-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Puberty", "Pregnancy", "Combined hormonal contraception"] },
    { label: "Features", items: ["Often none", "Postcoital bleeding", "Mucoid discharge", "Red velvety ring around the os"] },
    { label: "Differentials", items: ["Chlamydia or gonorrhoea cervicitis", "Cervical polyp", "Cervical intraepithelial neoplasia", "Cervical cancer"] },
    { label: "Before treating", items: ["STI tests", "Screening up to date", "Pregnancy test"] },
    { label: "Treatment", items: ["Reassurance", "Change contraception", "Silver nitrate cautery", "Cold coagulation or diathermy"] },
  ],
  presentation: {
    symptoms: [
      { text: "No symptoms: noticed during a speculum examination", node: "red" },
      { text: "Light bleeding after sex", node: "pcb", presents: ["abnormal-vaginal-bleeding"], claims: ["GYN-ECT-010"] },
      { text: "More clear or white, non-offensive discharge", node: "discharge", presents: ["vaginal-discharge"] },
      { text: "Spotting in pregnancy (other causes of bleeding must be excluded first)", node: "pcb" },
    ],
    signs: [
      { text: "Symmetrical red, velvety area around the external os with a clear edge", node: "red" },
      { text: "Light contact bleeding when swabbed", node: "pcb" },
      { text: "Smooth, regular cervix with no ulcer or mass; Nabothian follicles may be seen", node: "metaplasia" },
    ],
    labs: [
      { text: "Chlamydia and gonorrhoea tests negative", node: "swab" },
      { text: "Cervical screening normal or up to date", node: "swab" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Speculum examination and pregnancy test where relevant",
        shows: {
          beginner: "Looking at the cervix shows the red ring and checks that nothing looks worrying.",
          student: "A smooth, symmetrical red area fits ectropion. Irregularity, ulceration, a mass or heavy contact bleeding does not, and needs urgent colposcopy.",
        },
        node: "red",
        claims: ["GYN-ECT-020"],
      },
    ],
    confirmatory: [
      { test: "Vulvovaginal or endocervical swab for chlamydia and gonorrhoea", shows: "Excludes cervicitis, the main treatable mimic and a common cause of postcoital bleeding in young women.", node: "swab", claims: ["GYN-ECT-020"] },
      { test: "Check the cervical screening record", shows: "If she is eligible and overdue, take a sample. Screening is not brought forward or used as a test for symptoms.", node: "swab", claims: ["GYN-ECT-020"] },
    ],
    definitive: [
      { test: "Colposcopy", shows: "For persistent unexplained postcoital bleeding, an abnormal screening result or any doubt about the appearance; allows biopsy.", node: "missed", claims: ["GYN-ECT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain that it is a normal variant, not a disease or a precancer, and that it often settles without treatment", claims: ["GYN-ECT-020"] },
    ],
    firstLine: [
      { action: "No treatment if there are no symptoms; treat any infection found", claims: ["GYN-ECT-020"] },
      { action: "Troublesome symptoms: consider changing from combined hormonal contraception to a method without oestrogen", claims: ["GYN-ECT-020"] },
    ],
    definitive: [
      { action: "Ablation of the area in a gynaecology or colposcopy clinic (silver nitrate cautery, cold coagulation or diathermy) once infection is excluded and screening is normal", detail: "Discharge is expected for a few weeks while the area heals with squamous epithelium.", claims: ["GYN-ECT-020"] },
    ],
    escalation: [
      { action: "Cervix that looks suspicious: urgent suspected cancer referral. Persistent postcoital bleeding despite normal tests: refer to gynaecology", claims: ["GYN-ECT-001", "GYN-ECT-020"] },
      { action: "In pregnancy: do not ablate; it resolves after delivery. Assess bleeding in pregnancy on its own merits", claims: ["GYN-ECT-020"] },
    ],
  },
  reasoning: [
    { answer: "Squamous epithelium covers the ectocervix, columnar epithelium lines the canal, and the junction moves with oestrogen." },
    { answer: "Oestrogen everts the canal lining so that thin columnar epithelium lies on the visible cervix." },
    { answer: "The area looks red, bleeds on contact and makes more mucus; it then heals by squamous metaplasia." },
    { answer: "Usually an incidental finding; otherwise postcoital spotting and mucoid discharge in a young woman, a pregnant woman or a pill user." },
    { answer: "Cervicitis from chlamydia or gonorrhoea, cervical polyp, cervical cancer, vaginitis, endometrial causes of bleeding, breakthrough bleeding on contraception." },
    { answer: "An irregular, ulcerated or hard cervix, persistent or heavy bleeding, or bleeding after the menopause is not explained by ectropion." },
    { answer: "Exclude the mimics, reassure, and reduce oestrogen or ablate the exposed epithelium only when symptoms justify it." },
    { answer: "Pregnancy, a positive infection test, overdue or abnormal screening, or an atypical appearance changes the plan." },
  ],
  twist: {
    change: "The same appearance and symptoms are found in a 58-year-old who is eight years past the menopause and takes no hormones.",
    consequence: "Without oestrogen an ectropion is unlikely, and any bleeding after the menopause needs investigation for endometrial and cervical cancer. Refer on a suspected cancer pathway rather than reassure.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a cervical ectropion looks red and bleeds on contact although nothing is ulcerated.",
      prompt: "Compare the two epithelia.",
      keyPoints: ["Oestrogen enlarges the cervix", "Squamocolumnar junction moves outwards", "Columnar epithelium is one cell thick", "Underlying vessels show through and are easily traumatised"],
      model: "Oestrogen enlarges the cervix and everts the endocervical lining, so single-layered columnar epithelium lies on the ectocervix. The vascular stroma shows through this thin layer as red, and minor contact ruptures the superficial vessels. The surrounding stratified squamous epithelium is thick, so it looks pale pink and does not bleed.",
      rule: "Thin lining in the wrong place.",
    },
    q2: {
      kind: "recognition",
      stem: "At 20 weeks of pregnancy a woman has spotting after sex. The placenta is not low, the fetus is well, and the cervix is closed with a red velvety ring around the os.",
      prompt: "What is the likely cause and what is done about it?",
      keyPoints: ["Pregnancy is a high-oestrogen state", "Red velvety ring", "Other causes of bleeding excluded", "No treatment; resolves after delivery"],
      model: "Cervical ectropion of pregnancy. Once placental and other causes are excluded and infection tests are negative, reassure; it is not treated in pregnancy.",
      answerLabel: "Cervical ectropion",
      rule: "Ectropion in pregnancy: reassure after excluding the rest.",
    },
    q3: {
      kind: "investigation",
      stem: "A 23-year-old on the combined pill has postcoital spotting and a red ring around the os. She has a new partner. She is not yet eligible for cervical screening.",
      lead: "Which investigation is most important?",
      options: [
        { text: "Chlamydia and gonorrhoea nucleic acid amplification test", why: "Correct. Cervicitis is a common, treatable mimic at this age." },
        { text: "Cervical screening sample taken early", why: "Screening is not brought forward to investigate symptoms.", errorType: "application" },
        { text: "Transvaginal ultrasound", why: "Does not assess the cervical surface.", errorType: "discrimination" },
        { text: "Serum oestradiol", why: "The diagnosis is clinical; hormone levels add nothing.", errorType: "knowledge" },
        { text: "Endometrial biopsy", why: "For suspected endometrial disease, which is very unlikely at 23.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Exclude infection before attributing contact bleeding to ectropion.",
      rule: "Postcoital bleeding in the young: test for chlamydia.",
    },
    q4: {
      kind: "management",
      stem: "A 26-year-old has an ectropion found incidentally during a screening sample. She has no symptoms and her tests are normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Reassure; no treatment needed", why: "Correct. An asymptomatic ectropion is a normal variant." },
        { text: "Silver nitrate cautery", why: "Reserved for troublesome symptoms.", errorType: "threshold" },
        { text: "Large loop excision of the transformation zone", why: "A treatment for high-grade cervical intraepithelial neoplasia, not ectropion.", errorType: "discrimination" },
        { text: "Urgent suspected cancer referral", why: "For a cervix that looks suspicious, which this does not.", errorType: "reading" },
        { text: "A course of oral metronidazole", why: "There is no infection to treat.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Treatment is for symptoms only.",
      rule: "No symptoms, no treatment.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 24-year-old has postcoital bleeding, lower abdominal pain and a yellow discharge. The cervix is red and swollen with pus at the os, and moving it is painful.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Cervicitis with pelvic inflammatory disease", why: "Correct. Mucopurulent discharge, pain and cervical excitation indicate infection." },
        { text: "Cervical ectropion", why: "Ectropion gives clear mucus and no pain or tenderness.", errorType: "discrimination" },
        { text: "Bacterial vaginosis", why: "Causes a thin grey fishy discharge without cervical inflammation or pain.", errorType: "discrimination" },
        { text: "Cervical polyp", why: "Would be seen as a smooth red projection through the os, without pus or tenderness.", errorType: "reading" },
        { text: "Physiological discharge", why: "Does not cause bleeding, pus or pain.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pus, pain and tenderness mean infection, which needs prompt antibiotics and partner notification.",
      rule: "Pus and pain are not ectropion.",
    },
  },
  levels: {
    "High oestrogen: puberty, pregnancy, combined pill": { beginner: "High oestrogen" },
    "Cervix enlarges and the canal lining everts": { beginner: "The cervix swells and rolls outwards" },
    "Thin columnar epithelium lies on the ectocervix": { beginner: "Thin inner lining sits on the outside" },
    "Red velvety ring around the os": { beginner: "A red patch around the opening" },
    "Postcoital bleeding": { beginner: "Spotting after sex" },
    "Increased clear mucoid discharge": { beginner: "More clear discharge" },
    "Negative infection tests and normal cervical screening": { beginner: "Infection and screening tests are clear" },
    "Squamous metaplasia forms the transformation zone": { beginner: "Tough lining slowly grows back over it" },
    "Risk of mislabelling cervicitis or cancer as ectropion": { beginner: "Something else could be mistaken for it" },
  },
  enquiry: {
    opening: "An ectropion is harmless, yet the same exposed lining is where two important diseases begin.",
    questions: [
      {
        question: "Does having an ectropion make chlamydia or HPV infection more likely?",
        status: "debated",
        answer: {
          beginner: "Possibly. The exposed inner lining is the kind of tissue these infections prefer, but studies do not all agree, and an ectropion is not a reason for worry or treatment.",
          student: "Chlamydia infects columnar cells, and HPV infects the metaplastic cells of the transformation zone, so a larger exposed area is a plausible reason for the higher rates of both in young women. Observational studies have found an association with chlamydia in some populations and not in others; behaviour and age confound the comparison.",
          advanced: "The biological argument is strong and the epidemiological one is mixed. Ectropion is assessed by eye with poor agreement between observers, hormonal contraception both causes ectropion and correlates with sexual behaviour, and no trial has tested whether ablating ectropion prevents infection. It is therefore not treated for that purpose.",
        },
        discriminate: "If ectropion itself raises risk, the association should persist after adjustment for age, partner number and contraceptive method, and should scale with the measured area of ectopy.",
        limits: "Measurement of ectropion is subjective and most data are cross-sectional.",
        claims: ["GYN-ECT-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-ECT-010", text: "Cervical epithelia and the squamocolumnar junction; oestrogen-driven eversion in puberty, pregnancy and combined hormonal contraception; appearance, contact bleeding and mucoid discharge; squamous metaplasia, the transformation zone and Nabothian follicles; benign nature; mimics including cervicitis, polyp and cancer; the proposed link with chlamydia and HPV susceptibility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-ECT-001", text: "NICE NG12 (updated April 2026): consider a suspected cancer pathway referral if, on examination, the appearance of the cervix is consistent with cervical cancer.", source: "nice-ng12", locator: "Recommendation 1.5.16", review: "unreviewed" },
    { id: "GYN-ECT-020", text: "Speculum examination; testing for chlamydia and gonorrhoea; checking screening status without bringing screening forward; reassurance and no treatment when asymptomatic; changing oestrogen-containing contraception; ablation (silver nitrate, cold coagulation, diathermy) for symptoms after infection and neoplasia are excluded; no ablation in pregnancy; colposcopy or urgent referral for persistent bleeding or a suspicious cervix. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
