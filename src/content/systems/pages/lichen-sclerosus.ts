import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lichen sclerosus (vulval). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const lichenSclerosus: TopicPage = {
  slug: "lichen-sclerosus",
  vignette: {
    text:
      "A 64-year-old woman has had an intensely itchy vulva for a year, worse at night, and has scratched until it is sore. Sex has become painful and the skin splits. Antifungal creams have not helped. She has hypothyroidism. On examination there are white, thin, crinkled patches around the vulva and anus in a figure-of-eight pattern, with small purple bruises. The labia minora are partly fused and the clitoral hood is sealed over. The vaginal walls look normal.",
    question: "What explains white, fragile skin with loss of the normal vulval shape, and why does she need long-term follow-up?",
    reveal:
      "Lichen sclerosus. A chronic, probably autoimmune inflammation of the vulval skin thins the surface layer and replaces the elastic tissue beneath with stiff scar-like collagen, so the skin is white, itchy, easily bruised and scars together. It is treated with a potent topical steroid ointment and emollients. There is a small risk of squamous cell carcinoma of the vulva, so any persistent ulcer, lump or thickened area must be biopsied.",
  },
  summary: {
    beginner:
      "Lichen sclerosus is a long-term skin condition that mainly affects the skin of the vulva and around the anus. The skin becomes white, thin, itchy and fragile, and over time it can scar so that the normal folds stick together. It is not an infection and cannot be caught. It is most common in women after the menopause and in young girls. A strong steroid ointment controls it well. A few women develop skin cancer in the affected area, so it is checked regularly.",
    student:
      "Lichen sclerosus is a chronic inflammatory dermatosis of anogenital skin, thought to be autoimmune and associated with thyroid disease, vitiligo and other autoimmune conditions. It peaks in prepubertal girls and postmenopausal women; in men it affects the foreskin and glans. It causes itch, soreness, superficial dyspareunia and dysuria. Signs are porcelain-white atrophic plaques in a figure-of-eight around the vulva and anus, purpura, fissures and architectural change (resorption and fusion of the labia minora, burying of the clitoris, narrowing of the introitus); the vagina is spared. The diagnosis is clinical, with biopsy if it is uncertain, fails to respond or cancer is suspected. Treat with a potent or very potent topical corticosteroid (clobetasol propionate) and emollients. Vulval squamous cell carcinoma (SCC) develops in a small minority.",
    advanced:
      "Circulating antibodies to extracellular matrix protein 1 are described but their causal role is unproven. Carcinoma arises through a human papillomavirus (HPV) independent pathway via differentiated vulval intraepithelial neoplasia, distinct from the HPV-driven pathway seen in younger women. Observational data suggest that sustained steroid control reduces both scarring and cancer risk, which is the argument for maintenance treatment rather than treating flares alone.",
  },
  normal: {
    beginner:
      "Vulval skin has a tough outer layer over a stretchy, well-supplied layer underneath. This lets it stretch, resist rubbing and heal quickly. The labia and the hood over the clitoris are separate folds.",
    student:
      "The vulva is covered by keratinised stratified squamous epithelium over a dermis rich in elastic fibres and vessels, becoming non-keratinised mucosa at the vestibule and vagina. Immune tolerance normally prevents lymphocytes attacking the basal layer.",
    advanced:
      "The dermo-epidermal junction and papillary dermis contain basement membrane and matrix proteins that regulate keratinocyte differentiation and collagen organisation.",
  },
  keyPoints: [
    "Itchy, white, thin vulval skin in a figure-of-eight around vulva and anus; the vagina is spared.",
    "Scarring changes the anatomy: fused labia minora, buried clitoris, narrowed introitus.",
    "Clinical diagnosis; biopsy if atypical, unresponsive or suspicious for cancer.",
    "Treat with a very potent topical steroid (clobetasol propionate) and emollients.",
    "Small risk of vulval squamous cell carcinoma: follow up and biopsy any persistent lesion.",
  ],
  mechanism: [
    {
      id: "autoimmune",
      kind: "trigger",
      label: "Autoimmune tendency in genital skin, low-oestrogen years",
      uncertain: true,
      why: {
        beginner: "The body's defence cells seem to attack the skin by mistake. Why is not fully known. It often goes with other autoimmune conditions such as thyroid disease.",
        student: "Associated with autoimmune thyroid disease, vitiligo, alopecia areata and pernicious anaemia, and with a family history. Peaks before puberty and after the menopause. Trauma and friction can localise lesions (Koebner phenomenon). The cause is not established.",
      },
      claims: ["GYN-LS-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Lymphocytic inflammation at the dermo-epidermal junction",
      from: [{ id: "autoimmune", verb: "directs", type: "causes" }],
      why: {
        beginner: "Defence cells gather just under the surface of the skin and damage it.",
        student: "A band of T lymphocytes beneath the epidermis damages the basal layer and alters fibroblast activity.",
      },
      claims: ["GYN-LS-010"],
    },
    {
      id: "sclerosis",
      kind: "process",
      label: "Thin epidermis over hyalinised, sclerotic dermis",
      from: [{ id: "inflammation", verb: "over time produces", type: "causes" }],
      predict: "The stretchy, blood-rich layer under the skin is replaced by stiff, pale collagen and the surface thins. How will the skin look and behave?",
      why: {
        beginner: "The surface thins and the layer beneath turns into stiff, pale, scar-like tissue with fragile blood vessels.",
        student: "Epidermal atrophy with hyperkeratosis and loss of rete ridges, over a band of homogenised collagen in the upper dermis with loss of elastic fibres and poorly supported capillaries.",
      },
      claims: ["GYN-LS-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Vulval itch, soreness and superficial dyspareunia",
      from: [{ id: "inflammation", verb: "is felt as", type: "causes" }, { id: "sclerosis", verb: "splits easily, adding", type: "worsens" }],
      why: {
        beginner: "The inflamed skin itches, especially at night. Scratching and stretching split the thin skin, which then stings.",
        student: "Itch is often nocturnal. Fissures cause pain on intercourse, on passing urine and, with perianal disease, on defaecation; in girls this presents as constipation.",
      },
      claims: ["GYN-LS-010"],
    },
    {
      id: "plaques",
      kind: "sign",
      label: "Porcelain-white atrophic plaques with purpura and fissures",
      from: [{ id: "sclerosis", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "The stiff pale layer shows through thin skin as white, crinkled patches, and fragile vessels leak to give small bruises.",
        student: "White, wrinkled 'cigarette paper' plaques around the vulva and anus in a figure-of-eight, with ecchymoses and erosions. The vagina is not involved because the disease affects keratinised skin.",
      },
      claims: ["GYN-LS-010"],
    },
    {
      id: "scarring",
      kind: "complication",
      label: "Scarring: fused labia, buried clitoris, narrowed introitus",
      from: [{ id: "sclerosis", verb: "as it progresses causes", type: "risk" }],
      why: {
        beginner: "Raw surfaces heal stuck together, so the normal folds are lost and the opening narrows.",
        student: "Resorption and fusion of the labia minora, adhesion of the clitoral hood and introital stenosis cause dyspareunia, difficulty with urinary stream and sexual dysfunction. Changes are permanent, which is why early control matters.",
      },
      claims: ["GYN-LS-010"],
    },
    {
      id: "histology",
      kind: "lab",
      label: "Biopsy: epidermal atrophy, hyalinised band, lichenoid infiltrate",
      from: [{ id: "sclerosis", verb: "is confirmed by", type: "reveals" }],
      why: "A punch biopsy shows the characteristic layers and, importantly, excludes intraepithelial neoplasia or invasive carcinoma.",
      claims: ["GYN-LS-020"],
    },
    {
      id: "scc",
      kind: "complication",
      label: "Vulval squamous cell carcinoma",
      from: [{ id: "inflammation", verb: "if chronic and uncontrolled risks", type: "risk" }],
      why: {
        beginner: "Years of inflammation and repair can, in a small number of women, lead to skin cancer in the affected area.",
        student: "A small minority develop SCC, through differentiated vulval intraepithelial neoplasia and independent of HPV. It appears as a persistent ulcer, nodule or thickened plaque.",
      },
      claims: ["GYN-LS-010"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Postmenopausal women", "Prepubertal girls", "Men (foreskin and glans)", "Other autoimmune disease", "Family history"] },
    { label: "Symptoms", items: ["Itch, worse at night", "Soreness", "Painful intercourse", "Dysuria", "Painful defaecation, constipation in girls", "Sometimes none"] },
    { label: "Signs", items: ["White atrophic plaques", "Figure-of-eight distribution", "Purpura", "Fissures and erosions", "Fused labia minora", "Buried clitoris", "Vagina spared"] },
    { label: "Differentials", items: ["Lichen planus", "Genitourinary syndrome of menopause", "Vitiligo", "Candida", "Eczema or lichen simplex", "Vulval intraepithelial neoplasia"] },
    { label: "Treatment", items: ["Very potent topical steroid", "Emollient and soap substitute", "Maintenance treatment", "Specialist second-line agents", "Surgery for adhesions or cancer"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vulval and perianal itch, often worse at night", node: "itch", presents: ["vulval-itching-lesion", "pruritus"], claims: ["GYN-LS-010"] },
      { text: "Soreness and pain at the entrance during intercourse", node: "itch", presents: ["painful-sexual-intercourse", "sexual-dysfunction"] },
      { text: "Stinging on passing urine; poor or deflected stream if scarring is severe", node: "scarring", presents: ["urinary-symptoms"] },
      { text: "Painful defaecation; in girls, constipation", node: "itch", presents: ["perianal-symptoms", "constipation-presentation"] },
    ],
    signs: [
      { text: "White, thin, wrinkled plaques around vulva and anus (figure-of-eight)", node: "plaques", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Purpura, fissures and erosions", node: "plaques" },
      { text: "Loss or fusion of the labia minora, buried clitoris, narrowed introitus", node: "scarring" },
      { text: "Persistent ulcer, lump or thickened plaque: suspect carcinoma", node: "scc", presents: ["vulval-vaginal-lump", "skin-ulcer-s"] },
    ],
    labs: [
      { text: "Biopsy, when taken: thinned epidermis, hyalinised upper dermis, band of lymphocytes beneath", node: "histology", claims: ["GYN-LS-020"] },
      { text: "Thyroid function may be abnormal because of associated autoimmune disease", node: "autoimmune" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and careful examination of the vulva, perineum and perianal skin",
        shows: {
          beginner: "The appearance is usually typical enough to make the diagnosis without tests.",
          student: "A clinical diagnosis in typical cases. Note the vaginal mucosa is spared (involvement suggests lichen planus), record the anatomy, and look for any area suspicious of cancer.",
        },
        node: "plaques",
        claims: ["GYN-LS-001", "GYN-LS-020"],
      },
    ],
    confirmatory: [
      { test: "Tests for associated or alternative conditions when the history suggests them (thyroid function, swabs for candida)", shows: "Autoimmune thyroid disease is associated; infection can coexist and worsen symptoms.", node: "autoimmune", claims: ["GYN-LS-020"] },
    ],
    definitive: [
      {
        test: "Vulval punch biopsy",
        shows: {
          beginner: "A small sample of skin is taken under local anaesthetic to confirm the diagnosis and make sure there is no cancer.",
          student: "Not needed routinely. Indicated when the diagnosis is uncertain, when there is no response to adequate steroid treatment, or when there is a persistent ulcer, nodule, thickened or pigmented area suggesting neoplasia.",
        },
        node: "histology",
        claims: ["GYN-LS-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Explain that it is a long-term skin condition, not an infection and not caused by poor hygiene; avoid soap, perfumed products and tight clothing; use an emollient as a soap substitute and barrier", claims: ["GYN-LS-001", "GYN-LS-020"] },
    ],
    firstLine: [
      { action: "Very potent topical corticosteroid ointment (clobetasol propionate), applied once daily at first and then tapered over about three months; show the woman exactly where to apply it", claims: ["GYN-LS-020"] },
      { action: "Review after the initial course: symptoms should have settled and the skin texture improved, although scarring does not reverse", claims: ["GYN-LS-020"] },
    ],
    definitive: [
      { action: "Maintenance: steroid as needed for flares or regularly at reduced frequency, with emollients; teach self-examination and ask her to report any new lump, ulcer or change", claims: ["GYN-LS-020"] },
      { action: "Long-term follow-up, at least yearly once stable, in primary care or a vulval clinic", claims: ["GYN-LS-020"] },
    ],
    escalation: [
      { action: "No response to adequate steroid treatment: check adherence and diagnosis, biopsy, and refer to a specialist vulval clinic; second-line agents such as topical calcineurin inhibitors are specialist decisions", claims: ["GYN-LS-020"] },
      { action: "Suspected carcinoma: urgent suspected cancer referral. Surgery is reserved for cancer or for adhesions causing functional problems", claims: ["GYN-LS-001", "GYN-LS-020"] },
    ],
  },
  reasoning: [
    { answer: "Vulval skin is keratinised epithelium over an elastic, vascular dermis, with separate, mobile folds." },
    { answer: "A chronic, probably autoimmune, lymphocytic inflammation attacks the junction between epidermis and dermis." },
    { answer: "The epidermis thins and the upper dermis becomes sclerotic, giving white fragile skin, fissures, scarring and, rarely, carcinoma." },
    { answer: "Itch and soreness in a postmenopausal woman or a young girl, with white atrophic plaques around vulva and anus and loss of normal anatomy." },
    { answer: "Lichen planus (involves the vagina and mouth), genitourinary syndrome of menopause, vitiligo, candida, eczema, lichen simplex and vulval intraepithelial neoplasia." },
    { answer: "A persistent ulcer, lump or thickened plaque, or failure to respond to treatment, needs biopsy to exclude carcinoma." },
    { answer: "Suppress inflammation with a very potent topical steroid, protect the skin with emollients, and keep control long term to limit scarring." },
    { answer: "Atypical appearance, vaginal involvement, treatment failure or a suspicious lesion each prompt biopsy and specialist referral." },
  ],
  twist: {
    change: "A 6-year-old girl is brought with vulval itching, soreness and constipation. The skin around her vulva and anus is white and thin, with a few purple bruise-like marks.",
    consequence: "Lichen sclerosus has a second peak in prepubertal girls, and its purpura and fissures can be mistaken for signs of sexual abuse. The pattern points to the skin disease; she needs assessment by a clinician experienced in the condition, while any safeguarding concern is still considered on its own merits, since the two can coexist.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the skin in lichen sclerosus is white, bruises easily and scars.",
      prompt: "Describe what happens to the epidermis and the upper dermis.",
      keyPoints: ["Lymphocytic inflammation at the dermo-epidermal junction", "Epidermal atrophy", "Hyalinised collagen replaces elastic, vascular dermis", "Fragile vessels bleed; raw surfaces fuse"],
      model: "Chronic lymphocytic inflammation at the dermo-epidermal junction thins the epidermis and replaces the elastic, vascular upper dermis with a band of homogenised collagen. The pale collagen shows through as white plaques, poorly supported capillaries rupture to give purpura, the inelastic skin fissures, and eroded surfaces heal together, fusing the labia and burying the clitoris.",
      rule: "Thin surface, stiff pale layer beneath.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old woman has nocturnal vulval itch. There are white, crinkled plaques around the vulva and anus, the labia minora are absent, and the vagina is healthy.",
      prompt: "What is the diagnosis and the first-line treatment?",
      keyPoints: ["Lichen sclerosus", "Figure-of-eight white plaques with architectural loss", "Vagina spared", "Very potent topical steroid and emollients"],
      model: "Lichen sclerosus, a clinical diagnosis here. Treat with a very potent topical corticosteroid such as clobetasol propionate, tapered over about three months, with emollients, and arrange follow-up.",
      answerLabel: "Lichen sclerosus",
      rule: "White, itchy, scarred vulva: lichen sclerosus.",
    },
    q3: {
      kind: "management",
      stem: "A 62-year-old woman has typical vulval lichen sclerosus with no suspicious lesions.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Clobetasol propionate ointment", why: "Correct. A very potent topical steroid is first line." },
        { text: "Vaginal oestrogen cream", why: "Treats genitourinary syndrome of menopause, not this inflammatory dermatosis.", errorType: "discrimination" },
        { text: "Clotrimazole cream", why: "An antifungal; the condition is not an infection.", errorType: "knowledge" },
        { text: "Hydrocortisone 1% cream", why: "Too weak to control the disease.", errorType: "threshold" },
        { text: "Surgical excision of the affected skin", why: "Surgery is for cancer or troublesome adhesions; disease recurs in the scar.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Potent steroid is safe on vulval skin in this condition when used as directed, and under-treatment is the commoner error.",
      rule: "Lichen sclerosus: very potent steroid first.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman with lichen sclerosus for ten years, who uses her ointment irregularly, has a firm, raised, ulcerated area on one labium majus that has not healed in six weeks.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral for biopsy", why: "Correct. A persistent ulcerated lesion on this background is carcinoma until proven otherwise." },
        { text: "Restart daily clobetasol and review in three months", why: "Delays the diagnosis of a possible cancer.", errorType: "sequencing" },
        { text: "Swab for herpes simplex and wait", why: "Herpes ulcers are painful, multiple and heal within weeks.", errorType: "discrimination" },
        { text: "Oral antibiotics", why: "Does not address a firm non-healing lesion.", errorType: "application" },
        { text: "Cervical screening test", why: "This cancer pathway is not HPV screening related and cervical cytology does not sample vulval skin.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The risk of squamous cell carcinoma is small but real; any persistent ulcer, nodule or thickened plaque is biopsied.",
      rule: "Non-healing lesion in lichen sclerosus: biopsy.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 55-year-old woman has vulval soreness and painful intercourse. The vulva shows erosions with a lacy white edge, and the vaginal walls are red, eroded and beginning to adhere. She has white streaks inside her cheeks.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Lichen planus", why: "Correct. Erosive disease that involves the vagina and mouth, with lacy white striae." },
        { text: "Lichen sclerosus", why: "Spares the vagina and mouth.", errorType: "discrimination" },
        { text: "Genitourinary syndrome of menopause", why: "Gives pale thin mucosa, not erosions with oral lesions.", errorType: "discrimination" },
        { text: "Vulvovaginal candidiasis", why: "Causes itch and curdy discharge, not scarring erosions.", errorType: "knowledge" },
        { text: "Vulval intraepithelial neoplasia", why: "Usually a localised raised or pigmented lesion, without oral disease.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Vaginal and oral involvement separate lichen planus from lichen sclerosus.",
      rule: "Vagina or mouth involved: think lichen planus.",
    },
  },
  levels: {
    "Autoimmune tendency in genital skin, low-oestrogen years": { beginner: "The immune system turns on the genital skin" },
    "Lymphocytic inflammation at the dermo-epidermal junction": { beginner: "Defence cells inflame the skin just under the surface" },
    "Thin epidermis over hyalinised, sclerotic dermis": { beginner: "Thin surface over a stiff, pale layer" },
    "Vulval itch, soreness and superficial dyspareunia": { beginner: "Itching, soreness and painful sex" },
    "Porcelain-white atrophic plaques with purpura and fissures": { beginner: "White crinkled patches with small bruises and splits" },
    "Scarring: fused labia, buried clitoris, narrowed introitus": { beginner: "Scarring that changes the shape of the vulva" },
    "Biopsy: epidermal atrophy, hyalinised band, lichenoid infiltrate": { beginner: "A skin sample confirms it" },
    "Vulval squamous cell carcinoma": { beginner: "Skin cancer of the vulva, in a few women" },
  },
  enquiry: {
    opening: "Lichen sclerosus picks out genital skin, and two times of life: before puberty and after the menopause.",
    questions: [
      {
        question: "Why does lichen sclerosus favour genital skin at the two low-oestrogen stages of life?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. Low oestrogen, rubbing, moisture and urine on the skin have all been suggested as reasons why the immune system attacks this area at these ages.",
          student: "The age pattern suggests a hormonal influence, yet oestrogen treatment does not help and topical testosterone, once used, is no better than emollient. Friction and occluded, moist skin may localise an autoimmune tendency through the Koebner phenomenon; in men the disease is strongly linked to the uncircumcised state, which supports a local environmental factor.",
          advanced: "Autoantibodies to an extracellular matrix protein have been reported in many patients, but they may be a consequence of tissue damage. Genetic associations with immune response genes are described. No model yet explains both the site and the age distribution.",
        },
        discriminate: "Does disease activity change at puberty in affected girls in a way that tracks hormone levels, or does it persist regardless?",
        limits: "The condition is under-diagnosed and studies are small, so even its true frequency and natural history through puberty are uncertain.",
        claims: ["GYN-LS-010"],
      },
    ],
  },
  sources: [S.cksPruritusVulvae, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-LS-010", text: "Structure of vulval skin, the proposed autoimmune basis and disease associations, age distribution, Koebner phenomenon, histological changes, the mechanism of whiteness, purpura, fissuring and scarring, sparing of the vagina, the distinction from lichen planus and from genitourinary syndrome of menopause, presentation in children, and the HPV-independent route to vulval squamous cell carcinoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-LS-001", text: "Pruritus vulvae is a symptom with causes that are usually identifiable from history and examination: dermatological, infections and infestations, neoplastic, hormonal (atrophy around the menopause), gastrointestinal disease and urinary incontinence, neurological and systemic. Small risk of squamous cell carcinoma with lichen sclerosus and lichen planus; VIN may progress to cancer; chronic itch causes psychological, sexual and sleep problems, lichen simplex, scarring and secondary infection. History covers onset, triggers, associated symptoms, hygiene products, medicines, contraception, atopy; confirm itch rather than pain; examine the anogenital region and other skin sites. Advise showering with an emollient ointment, cleaning once daily, patting dry; avoid soap, water-only washing, shampoo, bubble bath, washes, wet wipes, tight or synthetic clothing, fragranced laundry products, spermicidal condoms, scented toilet paper and scratching. Treat the cause; emollient for symptoms; consider an antihistamine or tricyclic for sleep, a 1 to 2 week trial of low-potency topical corticosteroid, or a combined steroid with antifungal or antibacterial if infection. Refer to dermatology or gynaecology if persistent, uncertain or possibly premalignant; urgent referral within 2 weeks if vulval cancer is suspected.", source: "nice-cks-pruritus-vulvae", locator: "CKS Pruritus vulvae: Summary", review: "unreviewed" },
    { id: "GYN-LS-020", text: "Clinical diagnosis in typical cases; biopsy for diagnostic doubt, treatment failure or suspected neoplasia; tests for associated autoimmune disease when indicated; skin care and emollients; clobetasol propionate ointment once daily then tapered over about three months; review after the initial course; maintenance treatment, self-examination and long-term follow-up; specialist referral and second-line agents for non-response; urgent suspected cancer referral for a persistent lesion; surgery only for cancer or functional adhesions. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
