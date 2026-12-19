import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Genitourinary syndrome of menopause (vulvovaginal atrophy, atrophic vaginitis). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const genitourinarySyndromeOfMenopause: TopicPage = {
  slug: "genitourinary-syndrome-of-menopause",
  vignette: {
    text:
      "A 61-year-old woman, whose last period was nine years ago, has had vaginal dryness and soreness for two years. Sex has become painful and she noticed a smear of blood afterwards last week. She passes urine urgently and has had three urinary tract infections this year. Her hot flushes stopped long ago. On examination the vulval and vaginal skin is pale, thin and dry with few folds, and bleeds on gentle contact with the speculum.",
    question: "Why have these symptoms worsened with time when her hot flushes have gone, and what must not be missed?",
    reveal:
      "Genitourinary syndrome of menopause. The vagina, vulva, urethra and bladder base all depend on oestrogen; without it the lining thins, dries and loses its protective acidity. Unlike flushes, this does not settle with time. Because she has bled after the menopause, endometrial cancer must be excluded before the bleeding is put down to atrophy. Treatment is vaginal moisturisers and lubricants with low-dose vaginal oestrogen, continued long term.",
  },
  summary: {
    beginner:
      "After the menopause the body makes much less oestrogen. The skin of the vagina and vulva and the lining of the water pipe rely on oestrogen to stay thick, moist and stretchy. Without it they become thin, dry and sore, sex can hurt, and urine infections and urgency become more common. It is very common, tends to get worse with time and is easily treated with moisturisers and a small dose of oestrogen placed in the vagina.",
    student:
      "Genitourinary syndrome of menopause (GSM) is the collection of vulval, vaginal and lower urinary tract symptoms and signs caused by oestrogen deficiency; it replaces the older terms vulvovaginal atrophy and atrophic vaginitis. Features are dryness, burning, itching, superficial dyspareunia, postcoital bleeding, discharge, urgency, frequency, dysuria and recurrent urinary tract infection (UTI). The epithelium is pale, thin and dry with loss of rugae, and vaginal pH is raised. The diagnosis is clinical. Any postmenopausal bleeding needs endometrial cancer excluded. Treat with vaginal moisturisers and lubricants and low-dose vaginal oestrogen, which can be used alone or with systemic hormone replacement therapy (HRT) and continued for as long as needed.",
    advanced:
      "Unlike vasomotor symptoms, GSM is progressive and does not remit, and it also occurs in other low-oestrogen states: lactation, premature ovarian insufficiency, surgical menopause and treatment with aromatase inhibitors or gonadotrophin-releasing hormone analogues. Systemic HRT does not always relieve it, so vaginal oestrogen may be needed as well. Absorption from low-dose vaginal preparations is very small, which is why no progestogen is needed, but safety after breast cancer, especially with aromatase inhibitors, is less certain.",
  },
  normal: {
    beginner:
      "Oestrogen keeps the vaginal lining thick, folded and moist. Its cells store a sugar that friendly bacteria turn into acid, and that acid keeps harmful germs out. The same hormone keeps the lining of the water pipe healthy.",
    student:
      "Oestrogen maintains a thick, glycogen-rich, stratified squamous vaginal epithelium, with rugae, good blood flow and transudate. Lactobacilli ferment glycogen to lactic acid, keeping vaginal pH below about 4.5. The vagina, vulva, urethra and bladder trigone share an embryological origin and all carry oestrogen receptors.",
    advanced:
      "Oestrogen also maintains collagen, elastin and the urethral submucosal vascular plexus, which contributes to urethral closure.",
  },
  keyPoints: [
    "Caused by oestrogen deficiency; affects vagina, vulva, urethra and bladder base.",
    "Dryness, superficial dyspareunia, urgency and recurrent UTI after the menopause.",
    "Progressive: it does not settle with time as hot flushes do.",
    "Postmenopausal bleeding must be investigated before it is attributed to atrophy.",
    "Low-dose vaginal oestrogen works, needs no progestogen and can be continued long term.",
  ],
  mechanism: [
    {
      id: "deficiency",
      kind: "trigger",
      label: "Oestrogen deficiency after the menopause",
      why: {
        beginner: "When the ovaries stop working, oestrogen falls and stays low.",
        student: "Natural or surgical menopause, premature ovarian insufficiency, lactation, aromatase inhibitors and gonadotrophin-releasing hormone analogues all lower oestrogen.",
      },
      claims: ["GYN-GSM-010"],
    },
    {
      id: "thin",
      kind: "process",
      label: "Epithelium thins, loses glycogen, blood flow and elasticity",
      from: [{ id: "deficiency", verb: "removes the trophic signal, so", type: "causes" }],
      why: {
        beginner: "Without oestrogen the lining becomes thin and dry and loses its stretch.",
        student: "Fewer superficial cells and less glycogen, reduced blood flow and transudate, loss of collagen and elastin, and loss of rugae. The vagina shortens and narrows.",
      },
      claims: ["GYN-GSM-010"],
    },
    {
      id: "ph",
      kind: "lab",
      label: "Lactobacilli fall and vaginal pH rises",
      from: [{ id: "thin", verb: "starves lactobacilli of glycogen, so", type: "causes" }],
      predict: "Lactobacilli need glycogen from the lining to make acid. What happens to the vaginal pH and to the bacteria living there when glycogen runs out?",
      why: {
        beginner: "The friendly bacteria lose their food, the vagina becomes less acidic and other germs move in.",
        student: "Less lactic acid raises pH above the normal acidic range, and bowel organisms colonise the vagina and the area around the urethra.",
      },
      claims: ["GYN-GSM-010"],
    },
    {
      id: "dry",
      kind: "symptom",
      label: "Dryness, soreness, itching, superficial dyspareunia",
      from: [{ id: "thin", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Thin, dry skin is easily rubbed sore, so sex hurts at the entrance.",
        student: "Reduced lubrication and a fragile epithelium cause burning, irritation and pain on penetration; a thin watery or yellow discharge may occur.",
      },
      claims: ["GYN-GSM-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Pale, thin, dry mucosa with loss of rugae and petechiae",
      from: [{ id: "thin", verb: "is seen as", type: "reveals" }],
      why: "The epithelium looks pale, smooth and shiny, with small bleeding points; labia minora shrink, the introitus narrows and pubic hair thins.",
      claims: ["GYN-GSM-010"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Postcoital or postmenopausal spotting",
      from: [{ id: "thin", verb: "tears easily, causing", type: "causes" }],
      why: {
        beginner: "The fragile lining can split and bleed a little, especially after sex.",
        student: "Atrophy is the most common cause of postmenopausal bleeding, but it is a diagnosis of exclusion because the same symptom is the presentation of endometrial cancer.",
      },
      claims: ["GYN-GSM-010"],
    },
    {
      id: "urinary",
      kind: "symptom",
      label: "Urgency, frequency and dysuria",
      from: [{ id: "deficiency", verb: "also thins the urethra and trigone, causing", type: "causes" }],
      why: {
        beginner: "The lining of the water pipe thins too, so the bladder feels irritable.",
        student: "Urethral and trigonal epithelium is oestrogen dependent; atrophy causes irritative symptoms and may worsen incontinence.",
      },
      claims: ["GYN-GSM-010"],
    },
    {
      id: "uti",
      kind: "complication",
      label: "Recurrent urinary tract infection",
      from: [{ id: "ph", verb: "allows bowel organisms to colonise, risking", type: "risk" }, { id: "urinary", verb: "adds a thinned urethral barrier to", type: "risk" }],
      why: {
        beginner: "With the protective acid gone, bowel germs settle near the water pipe and climb into the bladder.",
        student: "Loss of lactobacilli permits colonisation of the vagina and periurethral area by coliforms, which ascend a short urethra with a thinned lining.",
      },
      claims: ["GYN-GSM-010"],
    },
  ],
  mindMap: [
    { label: "Causes of low oestrogen", items: ["Natural menopause", "Surgical menopause", "Premature ovarian insufficiency", "Breastfeeding", "Aromatase inhibitors", "GnRH analogues"] },
    { label: "Genital symptoms", items: ["Dryness", "Burning and itching", "Painful intercourse", "Spotting after sex", "Discharge"] },
    { label: "Urinary symptoms", items: ["Urgency", "Frequency", "Dysuria", "Recurrent infection"] },
    { label: "Signs", items: ["Pale, thin, dry mucosa", "Loss of rugae", "Petechiae", "Narrow introitus", "Raised vaginal pH"] },
    { label: "Treatment", items: ["Vaginal moisturiser", "Lubricant for sex", "Vaginal oestrogen pessary, cream, gel or ring", "Systemic HRT if other symptoms", "Specialist options if oestrogen unsuitable"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vaginal dryness, burning and soreness", node: "dry", presents: ["menopause-perimenopause-presentation"], claims: ["GYN-GSM-010"] },
      { text: "Vulval itching", node: "dry", presents: ["vulval-itching-lesion"] },
      { text: "Pain at the entrance during intercourse and loss of enjoyment of sex", node: "dry", presents: ["painful-sexual-intercourse", "sexual-dysfunction"] },
      { text: "Spotting after intercourse or other postmenopausal bleeding", node: "bleed", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Urgency, frequency, dysuria and repeated urine infections", node: "urinary", presents: ["urinary-symptoms"] },
      { text: "Thin watery or yellow discharge", node: "ph", presents: ["vaginal-discharge"] },
    ],
    signs: [
      { text: "Pale, thin, dry, shiny vaginal epithelium with loss of rugae", node: "signs" },
      { text: "Petechiae and contact bleeding", node: "bleed" },
      { text: "Shrinkage of the labia minora, narrow introitus, sparse pubic hair", node: "signs" },
    ],
    labs: [
      { text: "Vaginal pH raised above the normal acidic range", node: "ph" },
      { text: "Urine culture positive during a urinary tract infection", node: "uti" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination of the vulva and vagina",
        shows: {
          beginner: "The story and the look of the skin are usually enough to make the diagnosis.",
          student: "A clinical diagnosis. Ask directly: many women do not volunteer these symptoms. Look for an alternative skin disease such as lichen sclerosus, and for prolapse.",
        },
        node: "signs",
        claims: ["GYN-GSM-020"],
      },
      { test: "Urine dipstick and culture if there are urinary symptoms", shows: "Confirms or excludes infection; visible or persistent non-visible haematuria needs its own assessment.", node: "uti", claims: ["GYN-GSM-020"] },
    ],
    confirmatory: [
      { test: "Vaginal pH and swabs, only if discharge or the diagnosis is in doubt", shows: "A raised pH supports atrophy; swabs look for infection when discharge is offensive or profuse.", node: "ph", claims: ["GYN-GSM-020"] },
    ],
    definitive: [
      { test: "Postmenopausal bleeding: urgent referral with transvaginal ultrasound for endometrial thickness, and biopsy if thickened", shows: "Excludes endometrial cancer before bleeding is attributed to atrophy.", node: "bleed", claims: ["GYN-GSM-020"] },
      { test: "Vulval biopsy if there is a persistent ulcer, lump or white plaque", shows: "Excludes lichen sclerosus, vulval intraepithelial neoplasia and cancer.", node: "signs", claims: ["GYN-GSM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the cause and that it is common and treatable; advise avoiding soaps and perfumed products on the vulva", claims: ["GYN-GSM-020"] },
      { action: "Refer any unexplained postmenopausal bleeding on a suspected cancer pathway before starting treatment for atrophy", claims: ["GYN-GSM-020"] },
    ],
    firstLine: [
      { action: "Vaginal moisturisers used regularly and lubricants for intercourse; these can be used alone or with vaginal oestrogen", claims: ["GYN-GSM-001"] },
      { action: "Low-dose vaginal oestrogen (pessary, cream, gel or ring). No progestogen is needed, it can be used alongside systemic HRT, and it is continued for as long as needed because symptoms return on stopping", claims: ["GYN-GSM-001", "GYN-GSM-020"] },
    ],
    definitive: [
      { action: "Review at about three months; if symptoms persist, check technique and adherence, consider a different preparation and reconsider the diagnosis", claims: ["GYN-GSM-001", "GYN-GSM-020"] },
      { action: "Recurrent UTI after the menopause: vaginal oestrogen reduces recurrence and is tried before long-term antibiotic prophylaxis", claims: ["GYN-GSM-020"] },
    ],
    escalation: [
      { action: "History of breast cancer: offer non-hormonal moisturisers or lubricants first; consider vaginal oestrogen if symptoms continue, working with the breast cancer specialist if she is taking an aromatase inhibitor", claims: ["GYN-GSM-001"] },
      { action: "No response to or intolerance of vaginal oestrogen or moisturisers: consider vaginal prasterone; consider oral ospemifene if local treatment is impractical, for example because of disability", claims: ["GYN-GSM-001"] },
    ],
  },
  reasoning: [
    { answer: "Oestrogen keeps the vaginal, vulval and urethral epithelium thick, glycogen rich, moist and acidic." },
    { answer: "After the menopause oestrogen falls and these tissues atrophy." },
    { answer: "Thinning and dryness cause soreness and dyspareunia; loss of lactobacilli raises pH and allows infection; urethral atrophy causes urgency." },
    { answer: "A postmenopausal woman with dryness, painful sex, spotting, urgency or recurrent UTI and pale, thin, dry mucosa." },
    { answer: "Lichen sclerosus, lichen planus, candida, contact dermatitis, vulval or vaginal cancer, endometrial cancer for bleeding, and overactive bladder or infection for urinary symptoms." },
    { answer: "Postmenopausal bleeding, a vulval ulcer or lump, white plaques with architectural change, and haematuria." },
    { answer: "Replace moisture and replace oestrogen locally, where it is needed, at the lowest dose, and continue it." },
    { answer: "Bleeding redirects to cancer exclusion; past breast cancer changes the choice of treatment; other menopausal symptoms may justify systemic HRT as well." },
  ],
  twist: {
    change: "The same symptoms occur in a 52-year-old woman who takes an aromatase inhibitor after treatment for oestrogen receptor positive breast cancer.",
    consequence: "Her treatment works by removing oestrogen, so vaginal oestrogen is not started routinely. Moisturisers and lubricants come first, and any hormonal vaginal treatment is a decision for her breast cancer team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why recurrent urinary tract infections become more common after the menopause.",
      prompt: "Link oestrogen, glycogen, lactobacilli and pH.",
      keyPoints: ["Low oestrogen thins the epithelium and lowers glycogen", "Fewer lactobacilli, less lactic acid, higher pH", "Coliforms colonise vagina and periurethral area", "Thinned urethral lining allows ascent"],
      model: "Oestrogen deficiency thins the vaginal epithelium and reduces its glycogen. Lactobacilli decline, less lactic acid is made and pH rises, so coliforms from the bowel colonise the vagina and the skin around the urethra. The urethral lining is also atrophic, so organisms ascend to the bladder more easily.",
      rule: "No oestrogen, no glycogen, no acid.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman has painful intercourse, vaginal dryness and urinary urgency. Her vaginal walls are pale, smooth and dry with scattered petechiae. She has had no bleeding.",
      prompt: "What is the diagnosis, and what is first-line treatment?",
      keyPoints: ["Genitourinary syndrome of menopause", "Clinical diagnosis", "Moisturisers and lubricants", "Low-dose vaginal oestrogen, long term"],
      model: "Genitourinary syndrome of menopause, diagnosed clinically. Treat with vaginal moisturisers and lubricants and low-dose vaginal oestrogen, continued for as long as needed.",
      answerLabel: "Genitourinary syndrome of menopause",
      rule: "Dry, pale and thin after the menopause: local oestrogen.",
    },
    q3: {
      kind: "management",
      stem: "A 63-year-old woman with a uterus is started on a low-dose vaginal oestrogen pessary for vaginal dryness. She takes no other hormones and has had no bleeding.",
      lead: "What should she be told about progestogen?",
      options: [
        { text: "No progestogen is needed with low-dose vaginal oestrogen", why: "Correct. Systemic absorption is very small, so the endometrium is not stimulated." },
        { text: "She needs a cyclical oral progestogen", why: "Needed with systemic oestrogen, not low-dose vaginal oestrogen.", errorType: "application" },
        { text: "She needs a levonorgestrel intrauterine system first", why: "Endometrial protection is for systemic oestrogen.", errorType: "application" },
        { text: "She should use it for a maximum of three months", why: "Symptoms return on stopping; treatment is long term.", errorType: "threshold" },
        { text: "She must stop it if she starts systemic HRT", why: "The two can be used together.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Endometrial protection depends on dose and route. Any bleeding on treatment still needs investigation.",
      rule: "Vaginal oestrogen alone: no progestogen.",
    },
    q4: {
      kind: "investigation",
      stem: "A 67-year-old woman reports two episodes of vaginal bleeding. Her vagina looks atrophic, with contact bleeding from the vaginal wall.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral for transvaginal ultrasound to assess the endometrium", why: "Correct. Atrophy is a diagnosis of exclusion in postmenopausal bleeding." },
        { text: "Vaginal oestrogen and review in three months", why: "Treats the visible finding and may delay a cancer diagnosis.", errorType: "sequencing" },
        { text: "Vaginal moisturiser only", why: "Does not address the need to exclude cancer.", errorType: "sequencing" },
        { text: "High vaginal swab and wait for the result", why: "Infection is an unlikely cause and this delays referral.", errorType: "application" },
        { text: "Reassure that atrophy is the commonest cause", why: "True, but commonest is not the same as excluded.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Seeing atrophy does not exclude a second cause higher up.",
      rule: "Postmenopausal bleeding: exclude cancer first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 65-year-old woman has severe vulval itching. The vulval skin shows white, wrinkled, parchment-like patches around the vulva and anus, with fusion of the labia minora. The vagina itself looks normal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Lichen sclerosus", why: "Correct. White atrophic plaques with architectural change, sparing the vagina." },
        { text: "Genitourinary syndrome of menopause", why: "Affects the vagina, with pale thin mucosa and loss of rugae rather than white plaques and fusion.", errorType: "discrimination" },
        { text: "Vulvovaginal candidiasis", why: "Gives redness and a thick white discharge, not scarring.", errorType: "discrimination" },
        { text: "Contact dermatitis", why: "Red and inflamed, related to an irritant, without scarring.", errorType: "discrimination" },
        { text: "Vitiligo", why: "Loss of pigment without itch or change in texture.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Lichen sclerosus is treated with a potent topical steroid, not oestrogen, and needs follow-up because of a small cancer risk.",
      rule: "White plaques and fused labia: lichen sclerosus, not atrophy.",
    },
  },
  levels: {
    "Oestrogen deficiency after the menopause": { beginner: "Oestrogen falls after the menopause" },
    "Epithelium thins, loses glycogen, blood flow and elasticity": { beginner: "The lining gets thin, dry and less stretchy" },
    "Lactobacilli fall and vaginal pH rises": { beginner: "Friendly bacteria and protective acid are lost" },
    "Dryness, soreness, itching, superficial dyspareunia": { beginner: "Dryness, soreness, itching, painful sex" },
    "Pale, thin, dry mucosa with loss of rugae and petechiae": { beginner: "Pale, smooth, dry skin with tiny red spots" },
    "Postcoital or postmenopausal spotting": { beginner: "Spots of blood, often after sex" },
    "Urgency, frequency and dysuria": { beginner: "Needing to pass urine often and urgently; stinging" },
    "Recurrent urinary tract infection": { beginner: "Repeated urine infections" },
  },
  enquiry: {
    opening: "Hot flushes fade over the years after the menopause, but vaginal and urinary symptoms get worse.",
    questions: [
      {
        question: "Why do vasomotor symptoms settle with time while genitourinary symptoms progress?",
        status: "established",
        answer: {
          beginner: "Flushes come from the brain's temperature control reacting to the fall in oestrogen, and the brain gradually adjusts. The vaginal lining simply needs oestrogen to stay thick, and it cannot adjust to having none.",
          student: "Vasomotor symptoms reflect hypothalamic thermoregulatory instability during oestrogen withdrawal, which adapts over time. Genitourinary tissues depend on continuing oestrogen for their structure, so atrophy continues for as long as the deficiency lasts. What is less certain is why the severity varies so much between women with similar hormone levels.",
          advanced: "The first is a functional response to a change in hormone level; the second is loss of a trophic effect and so tracks the absolute level and its duration. Variation between women may reflect local androgen and oestrogen production, sexual activity and tissue receptor expression, but these explanations are not firmly established.",
        },
        discriminate: "Do genitourinary signs track the duration of oestrogen deficiency, while flushes track the rate of fall?",
        limits: "Symptoms are under-reported and measured inconsistently, so the natural history is less well described than for flushes.",
        claims: ["GYN-GSM-010"],
      },
    ],
  },
  sources: [S.ng23, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-GSM-010", text: "Oestrogen dependence of vaginal, vulval, urethral and trigonal epithelium, glycogen, lactobacilli and vaginal pH, the changes of atrophy and their symptoms and signs, mechanisms of recurrent urinary infection, other low-oestrogen states, the progressive course compared with vasomotor symptoms, and the differential diagnosis including lichen sclerosus. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-GSM-001", text: "Offer vaginal oestrogen for genitourinary symptoms associated with menopause, including in people using systemic HRT, choosing cream, gel, tablet, pessary or ring together, with regular review; serious adverse effects are very rare and absorption is minimal; symptoms often return on stopping. It can be used alone or with non-hormonal moisturisers or lubricants, which are considered alone if oestrogen is contraindicated or not wanted. Consider vaginal prasterone if these fail or are not tolerated, and oral ospemifene if local treatment is impractical. With a history of breast cancer, offer non-hormonal moisturisers or lubricants first, consider vaginal oestrogen if symptoms continue, and work with a breast cancer specialist for people on adjuvant aromatase inhibitors.", source: "nice-ng23", locator: "Recommendations 1.5.5 to 1.5.19", review: "unreviewed" },
    { id: "GYN-GSM-020", text: "Clinical diagnosis; urine testing for urinary symptoms; swabs only when in doubt; urgent referral and endometrial assessment for postmenopausal bleeding; vulval biopsy for suspicious lesions; moisturisers and lubricants; low-dose vaginal oestrogen without progestogen, usable with systemic HRT and continued long term; review at about three months; vaginal oestrogen for recurrent urinary tract infection after the menopause; non-hormonal treatment first and specialist advice after breast cancer; referral to a menopause specialist if no response. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
