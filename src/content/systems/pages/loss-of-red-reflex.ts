import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Loss of red reflex: how the red reflex is produced, why an absent, white or asymmetric reflex matters, and how to
 * separate congenital cataract, retinoblastoma, corneal opacity, vitreoretinal disease and simple asymmetry from squint
 * or refractive difference. Teaching draft, not clinically reviewed. Investigation and management points come from
 * general UK teaching and have not yet been checked against UK guidance.
 */
export const lossOfRedReflex: TopicPage = {
  slug: "loss-of-red-reflex",
  vignette: {
    text:
      "A mother brings her 14-month-old daughter to the GP because in several recent flash photographs one of the child's pupils looks white instead of red. Over the last month she has also noticed that the left eye sometimes turns inwards. The child is otherwise well and developing normally. With an ophthalmoscope held at arm's length in a darkened room, the right eye shows a bright red reflex, while the left pupil reflects a yellow-white glow.",
    question: "What is the most important cause to consider, and what should happen next?",
    reveal:
      "Leukocoria with a new squint in a young child: retinoblastoma must be excluded. A white tumour mass in the retina reflects light instead of the red choroid, and poor vision in that eye lets it drift (a squint). Refer urgently to paediatric ophthalmology, who will examine under anaesthesia and arrange imaging; confirmed cases are managed by a specialist retinoblastoma service. Congenital cataract is the other main cause of an abnormal reflex in infants and also needs urgent referral, because early treatment prevents permanent amblyopia.",
  },
  summary: {
    beginner:
      "When light shines into a healthy eye it bounces back red, because the back of the eye is full of blood vessels. If the reflection is missing, white or different between the two eyes, something is blocking or replacing that red layer. In babies and young children this can be a cloudy lens (cataract) or, rarely, a cancer of the eye, so it always needs urgent specialist review.",
    student:
      "The red reflex is checked at the newborn and 6 to 8 week examinations and whenever a parent reports a white pupil. An absent or dull reflex suggests an opacity in the media: corneal clouding (for example congenital glaucoma), congenital cataract (genetic, intrauterine infection, metabolic causes such as galactosaemia, Down syndrome), vitreous haemorrhage or opacity. A white reflex (leukocoria) suggests retinoblastoma, retinal detachment, retinopathy of prematurity, Coats disease, persistent fetal vasculature or toxocariasis. An asymmetric reflex can come from squint or unequal refraction (the Brückner test). Any abnormal reflex in a child needs urgent paediatric ophthalmology.",
    advanced:
      "The visual pathway develops in a critical period early in life: a dense cataract that blocks form vision causes deprivation amblyopia that cannot be reversed later, which is why dense congenital cataracts are removed in the first weeks of life. Retinoblastoma is caused by loss of both copies of RB1 in a retinal cell; in the heritable form the first loss is germline, so tumours are often bilateral and earlier, and other cancers are more likely later in life.",
  },
  normal: {
    beginner: "Light goes in through clear parts of the eye and reflects back red from the blood-rich lining at the back.",
    student:
      "Light passes through the clear cornea, aqueous, lens and vitreous, reflects from the retina and choroid (rich in blood) and returns along the same path. Viewed through an ophthalmoscope from about arm's length, both pupils glow an equal red (or orange or grey in darkly pigmented fundi).",
    advanced: "Because the reflex returns along the line of sight, an eye that is not aligned with the light or has a different refractive error reflects differently; the Brückner test uses this to screen for squint and anisometropia.",
  },
  keyPoints: [
    "Any absent, white or asymmetric red reflex in a child: urgent paediatric ophthalmology referral.",
    "A parent reporting a white pupil in photographs is taken seriously even if your examination looks normal.",
    "Leukocoria plus squint in a young child: exclude retinoblastoma.",
    "Dense congenital cataract must be treated early to prevent permanent amblyopia.",
    "Check the red reflex at the newborn and 6 to 8 week examinations, in a darkened room, at arm's length.",
  ],
  mechanism: [
    {
      id: "reflex",
      kind: "trigger",
      label: "Light through clear media reflects red from the choroid",
      why: {
        beginner: "A clear eye shines red back when light goes in.",
        student: "A normal reflex needs clear cornea, lens and vitreous and a normal retina over a vascular choroid. Anything that blocks, scatters or replaces that red background changes the reflex.",
      },
      claims: ["EYP-RRX-010"],
    },
    {
      id: "cornea",
      kind: "process",
      label: "Corneal clouding blocks light (congenital glaucoma, scarring)",
      from: [{ id: "reflex", verb: "is lost when", type: "causes" }],
      why: {
        beginner: "The clear front window of the eye becomes cloudy.",
        student: "In congenital glaucoma, raised pressure stretches the infant eye (large cornea, buphthalmos) and causes corneal oedema, watering and light sensitivity. Infection, trauma and metabolic storage disorders can also cloud the cornea.",
      },
      claims: ["EYP-RRX-010"],
    },
    {
      id: "lens",
      kind: "process",
      label: "The lens is cloudy from birth (congenital cataract)",
      from: [{ id: "reflex", verb: "is lost when", type: "causes" }],
      predict: "Why does a dense cataract present in the first weeks of life cause more lasting harm than the same cataract in an adult?",
      why: {
        beginner: "The lens inside the eye is cloudy, so light cannot get through properly.",
        student: "Causes include inherited mutations, intrauterine infection (rubella, cytomegalovirus, toxoplasmosis), metabolic disease (galactosaemia), chromosomal syndromes (Down syndrome) and many are unexplained. Bilateral cataracts warrant a search for systemic causes.",
      },
      claims: ["EYP-RRX-010"],
    },
    {
      id: "retina",
      kind: "process",
      label: "A white mass replaces the red retina (retinoblastoma)",
      from: [{ id: "reflex", verb: "is replaced when", type: "causes" }],
      why: {
        beginner: "A growth in the back of the eye is white, so the reflection looks white instead of red.",
        student: "Retinoblastoma is a malignant tumour of the developing retina, usually presenting before about 5 years. Loss of both RB1 alleles drives it; heritable cases are often bilateral and multifocal. It presents with leukocoria, squint, or a red, painful eye.",
      },
      claims: ["EYP-RRX-010"],
    },
    {
      id: "vit",
      kind: "process",
      label: "Vitreous or retinal disease obscures the reflex (detachment, haemorrhage, ROP)",
      from: [{ id: "reflex", verb: "is obscured when", type: "causes" }],
      why: {
        beginner: "Blood or a peeled-off retina behind the lens blocks the red glow.",
        student: "Retinopathy of prematurity (ROP) can progress to detachment; Coats disease, persistent fetal vasculature and toxocariasis give white reflexes; vitreous haemorrhage (including from abusive head trauma) dulls the reflex. In adults, dense cataract and vitreous haemorrhage are the usual causes.",
      },
      claims: ["EYP-RRX-010"],
    },
    {
      id: "leuk",
      kind: "sign",
      label: "Absent, white or asymmetric red reflex, often with squint",
      from: [
        { id: "lens", verb: "shows as", type: "causes" },
        { id: "retina", verb: "shows as", type: "causes" },
        { id: "vit", verb: "shows as", type: "causes" },
        { id: "cornea", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "One pupil looks dark, white or different from the other, and the eye may wander.",
        student: "A dark or dull reflex suggests an opacity; a white reflex suggests a retinal mass or detachment. Poor vision in one eye removes the drive to keep the eyes aligned, so a squint is a common accompanying sign; nystagmus suggests poor vision in both eyes from early infancy.",
      },
      claims: ["EYP-RRX-010"],
    },
    {
      id: "exam",
      kind: "lab",
      label: "Specialist examination, ultrasound and MRI identify the cause",
      from: [
        { id: "lens", verb: "is confirmed by", type: "reveals" },
        { id: "retina", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "An eye specialist looks inside the eye, often while the child is asleep under anaesthetic, and may arrange scans.",
        student: "Dilated examination (often under anaesthesia), ocular ultrasound showing a calcified mass, and MRI of the orbits and brain characterise retinoblastoma without radiation. Bilateral cataract prompts infection screening, metabolic tests and genetic assessment.",
      },
      claims: ["EYP-RRX-020"],
    },
    {
      id: "amb",
      kind: "complication",
      label: "Permanent deprivation amblyopia",
      from: [{ id: "lens", verb: "if not cleared early, causes", type: "risk" }],
      why: "The developing visual cortex needs a clear image from each eye; without it during the critical period, connections from that eye fail to form and vision stays poor even after the opacity is removed.",
      claims: ["EYP-RRX-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Tumour spreads beyond the eye, threatening life",
      from: [{ id: "retina", verb: "if delayed, leads to", type: "risk" }],
      why: "Untreated retinoblastoma extends along the optic nerve to the brain or spreads through the blood; caught early, survival is high and the eye and sight can often be saved.",
      claims: ["EYP-RRX-010"],
    },
  ],
  mindMap: [
    { label: "Cornea", items: ["Congenital glaucoma", "Corneal scarring or infection", "Metabolic storage disorders"] },
    { label: "Lens", items: ["Congenital cataract (inherited, infection, galactosaemia, Down syndrome)", "Traumatic cataract", "Age-related cataract (adults)"] },
    { label: "Vitreous and retina", items: ["Retinoblastoma", "Retinal detachment", "Retinopathy of prematurity", "Coats disease", "Persistent fetal vasculature", "Toxocariasis", "Vitreous haemorrhage"] },
    { label: "Asymmetry without opacity", items: ["Squint", "Unequal refractive error", "Large optic disc coloboma"] },
    { label: "Red flags", items: ["White pupil (leukocoria)", "New squint", "Red painful eye in a young child", "Family history of retinoblastoma", "Nystagmus or not fixing and following"] },
    { label: "Key tests", items: ["Red reflex in a dark room", "Brückner test", "Fix and follow", "Examination under anaesthesia", "Ocular ultrasound", "MRI orbits and brain"] },
  ],
  presentation: {
    symptoms: [
      { text: "Parent notices a white or odd pupil in flash photographs", node: "leuk" },
      { text: "Eye turns in or out, new or intermittent", node: "leuk", presents: ["squint"] },
      { text: "Baby does not fix on faces or follow objects", node: "amb", presents: ["abnormal-development-developmental-delay"] },
      { text: "Watering, light sensitivity and a large, hazy cornea", node: "cornea", presents: ["eye-pain-discomfort"] },
      { text: "Family history of childhood eye cancer or cataract", node: "retina" },
    ],
    signs: [
      { text: "Absent or dull red reflex in one or both eyes", node: "lens" },
      { text: "White reflex (leukocoria)", node: "retina" },
      { text: "Asymmetric reflex on Brückner test", node: "leuk" },
      { text: "Wandering eye movements (nystagmus)", node: "amb" },
      { text: "Red, painful eye or proptosis in advanced tumour", node: "spread", presents: ["red-eye"] },
    ],
    labs: [
      { text: "Calcified intraocular mass on ultrasound", node: "exam", claims: ["EYP-RRX-020"] },
      { text: "Positive infection, metabolic or genetic screen in bilateral cataract", node: "exam", claims: ["EYP-RRX-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Red reflex in a darkened room with an ophthalmoscope from about arm's length, comparing both eyes",
        shows: {
          beginner: "Checks that each pupil glows red and equally.",
          student: "Absent, dull, white or asymmetric reflexes are abnormal. Check fixing and following, pupils and eye alignment. If a parent reports a white pupil, refer even if your own check is normal.",
        },
        node: "leuk",
        claims: ["EYP-RRX-020"],
      },
      { test: "History of prematurity, pregnancy infections, family history and development", shows: "Points to retinopathy of prematurity, congenital infection, heritable retinoblastoma or cataract.", node: "lens", claims: ["EYP-RRX-020"] },
    ],
    confirmatory: [
      { test: "Urgent paediatric ophthalmology examination, often under anaesthesia, with ocular ultrasound", shows: "Cataract density and type, retinal mass with calcification, detachment, corneal and pressure abnormalities.", node: "exam", claims: ["EYP-RRX-020"] },
    ],
    definitive: [
      { test: "MRI orbits and brain for retinoblastoma; genetic testing for RB1; infection, metabolic and genetic tests for bilateral cataract", shows: "Optic nerve or intracranial spread; heritable status; systemic cause.", node: "exam", claims: ["EYP-RRX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any abnormal red reflex or reported white pupil in a child: urgent referral to paediatric ophthalmology, following the local newborn and infant screening pathway", claims: ["EYP-RRX-001", "EYP-RRX-020"] },
      { action: "Explain to parents why the referral is urgent without causing undue alarm; give written information and confirm the appointment", claims: ["EYP-RRX-020"] },
    ],
    firstLine: [
      { action: "Congenital cataract: early surgery for visually significant cataract, then optical correction (contact lens, glasses or lens implant) and amblyopia treatment with patching", claims: ["EYP-RRX-020"] },
      { action: "Congenital glaucoma: surgical lowering of eye pressure", claims: ["EYP-RRX-020"] },
    ],
    definitive: [
      { action: "Retinoblastoma: care in a specialist retinoblastoma centre with treatment chosen by tumour size and spread (laser, cryotherapy, chemotherapy, sometimes removal of the eye)", claims: ["EYP-RRX-020"] },
      { action: "Genetic counselling for families, and examination of siblings and children of affected people", claims: ["EYP-RRX-020"] },
    ],
    escalation: [
      { action: "Signs suggesting abusive head trauma (vitreous or retinal haemorrhage with unexplained injury): follow safeguarding procedures; long-term follow-up for vision, recurrence and second cancers in heritable retinoblastoma", claims: ["EYP-RRX-020"] },
    ],
  },
  reasoning: [
    { answer: "Light passes through clear cornea, lens and vitreous and reflects red from the retina and choroid, equally in both eyes." },
    { answer: "An opacity blocks the light (corneal clouding, cataract, vitreous blood), or a white mass or detached retina replaces the red background." },
    { answer: "Reduced vision, deprivation amblyopia, squint and nystagmus; retinoblastoma can spread and threaten life." },
    { answer: "Parental report of a white pupil, photographs, squint, poor fixing and following, prematurity, family history and examination of the reflex." },
    { answer: "Most likely in infants: congenital cataract, asymmetry from squint or refraction. Most dangerous: retinoblastoma. Also congenital glaucoma, retinopathy of prematurity, retinal detachment, Coats disease, vitreous haemorrhage." },
    { answer: "White pupil, new squint, red painful eye in a young child, family history of retinoblastoma, nystagmus or failure to fix and follow." },
    { answer: "Do not try to diagnose in primary care: refer urgently; specialists examine under anaesthesia, image, and treat the cause early to save life and sight." },
    { answer: "Laterality, family history and genetic results change treatment, surveillance of siblings and long-term follow-up." },
  ],
  twist: {
    change: "Instead, a baby at the 6 to 8 week check has a dull red reflex in both eyes and does not fix on her mother's face. Her mother had a rash illness early in pregnancy.",
    consequence: "Bilateral congenital cataracts, possibly from congenital rubella. Refer urgently to paediatric ophthalmology for early surgery, and arrange hearing, cardiac and infection assessment for the wider congenital infection picture.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why retinoblastoma makes the pupil look white rather than red.",
      prompt: "What normally gives the reflex its red colour?",
      keyPoints: ["Red reflex comes from the vascular choroid and retina", "Light must pass through clear media", "Tumour is a white mass in front of the choroid", "Light reflects off the tumour instead", "White reflex (leukocoria)"],
      model: "The normal red reflex is light reflected from the blood-rich choroid and retina through clear media. A retinoblastoma is a pale, often calcified mass on the retina; light reflects from its white surface before reaching the choroid, so the pupil glows white.",
      rule: "White pupil means something white is in the way.",
    },
    q2: {
      kind: "recognition",
      stem: "An 18-month-old boy's father says one eye looks 'cat-like' in photographs. The right eye has recently started to turn outwards. The right red reflex is white.",
      prompt: "What diagnosis must be excluded?",
      keyPoints: ["Young child", "Leukocoria", "New squint", "Poor vision in that eye", "Retinoblastoma"],
      model: "Retinoblastoma. Urgent referral to paediatric ophthalmology for examination under anaesthesia and imaging, and management in a specialist centre.",
      answerLabel: "Retinoblastoma",
      rule: "White reflex plus squint in a toddler: retinoblastoma until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 3-week-old baby has an absent red reflex in the left eye. The pupil looks grey. Ultrasound shows an attached retina and no mass.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Congenital cataract", why: "Correct. A lens opacity blocks the reflex; the retina is normal on ultrasound." },
        { text: "Retinoblastoma", why: "Would show an intraocular mass, often calcified.", errorType: "reading" },
        { text: "Retinal detachment", why: "Ultrasound shows the retina is attached.", errorType: "reading" },
        { text: "Squint", why: "Causes an asymmetric reflex, not an absent one.", errorType: "discrimination" },
        { text: "Conjunctivitis", why: "Does not affect the red reflex.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "An absent reflex with a grey pupil and a normal posterior segment points to cataract; early surgery protects the eye's visual development.",
      rule: "Absent reflex, normal retina: think cataract.",
    },
    q4: {
      kind: "investigation",
      stem: "A GP examines a 2-year-old whose mother has seen a white pupil in several photographs. In clinic, both red reflexes appear normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent paediatric ophthalmology referral", why: "Correct. A parental report of leukocoria warrants specialist examination even with a normal-looking reflex in clinic." },
        { text: "Reassure, as the examination is normal", why: "A small or peripheral tumour can be missed by a brief undilated check.", errorType: "threshold" },
        { text: "Repeat the check in 6 months", why: "Delays diagnosis of a potentially fatal tumour.", errorType: "threshold" },
        { text: "Refer to an optometrist for glasses", why: "Not the right pathway for suspected leukocoria.", errorType: "application" },
        { text: "Request a skull radiograph", why: "Not useful; specialist examination and ultrasound or MRI are needed.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Photographs capture the reflex at angles a clinic check may miss; parental concern about a white pupil is a red flag in itself.",
      rule: "Parent says white pupil: refer.",
    },
    q5: {
      kind: "management",
      stem: "A 4-week-old baby is found to have a dense unilateral congenital cataract.",
      lead: "Why is early surgery recommended?",
      options: [
        { text: "To prevent permanent deprivation amblyopia during the critical period", why: "Correct. The visual cortex needs a clear image from each eye early in life." },
        { text: "Because the cataract will cause glaucoma within days", why: "Not the main reason; glaucoma is a later risk, including after surgery.", errorType: "mechanism" },
        { text: "Because cataracts are malignant", why: "Cataracts are not tumours.", errorType: "knowledge" },
        { text: "Surgery is not needed; glasses will correct it", why: "Glasses cannot focus through an opaque lens.", errorType: "mechanism" },
        { text: "To allow the eye to grow to normal size", why: "Not the main reason for early surgery.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Without a clear image in the first weeks to months, connections from that eye to the visual cortex fail to develop; surgery, optical correction and patching together protect vision.",
      rule: "Early cataract out, or the brain stops listening to that eye.",
      safetyCritical: true,
    },
  },
  levels: {
    "Light through clear media reflects red from the choroid": { beginner: "A healthy eye glows red" },
    "Corneal clouding blocks light (congenital glaucoma, scarring)": { beginner: "Cloudy front window" },
    "The lens is cloudy from birth (congenital cataract)": { beginner: "Cloudy lens from birth" },
    "A white mass replaces the red retina (retinoblastoma)": { beginner: "A white growth in the eye" },
    "Vitreous or retinal disease obscures the reflex (detachment, haemorrhage, ROP)": { beginner: "Blood or a loose retina" },
    "Absent, white or asymmetric red reflex, often with squint": { beginner: "Dark, white or uneven glow" },
    "Specialist examination, ultrasound and MRI identify the cause": { beginner: "Specialist check and scans" },
    "Permanent deprivation amblyopia": { beginner: "The eye never learns to see well" },
    "Tumour spreads beyond the eye, threatening life": { beginner: "The cancer can spread" },
  },
  enquiry: {
    opening: "A tumour of the eye gave biology one of its best-known ideas about how cancer starts.",
    questions: [
      {
        question: "Why are inherited retinoblastomas usually in both eyes, while non-inherited ones are usually in one?",
        status: "established",
        answer: {
          beginner: "A tumour needs both copies of a protective gene to be broken. If a child is born with one copy already broken in every cell, it only takes one more break, which can happen in several places.",
          student: "This is the two-hit model: RB1 is a tumour suppressor, and both alleles must be lost. In heritable retinoblastoma the first hit is in every cell, so a second hit in any retinal cell causes a tumour, often in both eyes and earlier. In non-heritable disease both hits must occur in the same cell, which is rarer, so tumours are usually single.",
          advanced: "The model, derived from comparing the timing of unilateral and bilateral cases, has held up well; open questions include why second hits cluster in the developing retina and how best to screen relatives with mosaic RB1 variants.",
        },
        discriminate: "Does germline RB1 testing in apparently non-heritable unilateral cases change surveillance for siblings and later cancers?",
        limits: "Mosaicism and low-penetrance variants make genetic results harder to interpret.",
        claims: ["EYP-RRX-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-RRX-010", text: "Optics of the red reflex and the Brückner test; corneal clouding and congenital glaucoma; causes of congenital cataract; retinoblastoma, RB1 and the two-hit model; vitreoretinal causes of leukocoria (retinopathy of prematurity, detachment, Coats disease, persistent fetal vasculature, toxocariasis, vitreous haemorrhage); squint and nystagmus from poor vision; deprivation amblyopia and the critical period; spread of retinoblastoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-RRX-001", text: "NICE NG12 (updated April 2026): refer children and young people with unexplained petechiae or hepatosplenomegaly for immediate specialist assessment for leukaemia, and offer a very urgent full blood count for pallor, persistent fatigue, unexplained fever or persistent infection, generalised lymphadenopathy, persistent or unexplained bone pain, or unexplained bruising or bleeding. Consider very urgent referral (within 48 hours) for a palpable abdominal mass or unexplained enlarged abdominal organ (neuroblastoma, Wilms tumour; also unexplained visible haematuria for Wilms tumour), and for X-ray findings suggesting bone sarcoma. Consider a suspected cancer pathway referral to ophthalmology for an absent red reflex. Take parents' and carers' persistent concern into account when deciding to refer.", source: "nice-ng12", locator: "Recommendations 1.10.2, 1.10.3, 1.11.2, 1.12.1 to 1.12.3 and 1.13.1", review: "unreviewed" },
    { id: "EYP-RRX-020", text: "Red reflex check at the newborn and 6 to 8 week examinations and when parents report a white pupil; history; urgent paediatric ophthalmology referral; examination under anaesthesia, ocular ultrasound and MRI; genetic, infection and metabolic testing; early cataract surgery with optical correction and patching; surgery for congenital glaucoma; specialist retinoblastoma centre care; genetic counselling and screening of relatives; safeguarding; long-term follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
