import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Inflammatory conditions of the eye: episcleritis, scleritis and uveitis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked
 * against UK guidance.
 */
export const inflammatoryConditionsOfTheEye: TopicPage = {
  slug: "inflammatory-conditions-of-the-eye",
  vignette: {
    text:
      "A 29-year-old man has two days of an aching, red left eye with blurred vision. Bright light hurts, and the pain is worse when he reads. The redness is most intense in a ring around the cornea, the pupil is small and slightly irregular, and there is no discharge. For a year he has had low back pain and stiffness that is worst in the morning and eases with exercise.",
    question: "Why is the pupil small and irregular, and what links the eye to his back?",
    reveal:
      "Acute anterior uveitis (iritis), associated with HLA-B27 and probably axial spondyloarthritis. Inflammation of the iris and ciliary body causes spasm (pain on focusing, photophobia, a small pupil) and a sticky protein-rich aqueous that glues the iris to the lens (posterior synechiae, hence the irregular pupil). He needs same-day ophthalmology for slit-lamp confirmation, steroid drops and a dilating (cycloplegic) drop.",
  },
  summary: {
    beginner:
      "The wall of the eye has layers: a thin outer skin (episclera), the tough white coat (sclera) and a middle layer rich in blood vessels (uvea), which includes the coloured iris. Each can become inflamed without infection. Inflammation of the thin outer skin is mild and settles alone. Inflammation of the white coat is very painful and can damage the eye. Inflammation of the iris makes the eye ache, dislike light and see less clearly. The last two need an eye specialist the same day.",
    student:
      "Episcleritis: sectoral redness with mild or no pain, normal vision; vessels move with a cotton bud and blanch with phenylephrine; self-limiting. Scleritis: severe, boring pain that wakes the person and radiates to the face, tender globe, deep violaceous redness that does not blanch; about half have a systemic disease (rheumatoid arthritis, granulomatosis with polyangiitis); treated systemically (non-steroidal anti-inflammatory drug, NSAID, then corticosteroid and immunosuppression). Anterior uveitis: pain, photophobia, blurred vision, circumcorneal (ciliary) injection, small irregular pupil, cells and flare in the anterior chamber, keratic precipitates, sometimes a hypopyon; associated with HLA-B27 conditions, sarcoidosis, Behcet disease, inflammatory bowel disease and juvenile idiopathic arthritis; treated with topical corticosteroid and a cycloplegic. Scleritis and uveitis need same-day ophthalmology.",
    advanced:
      "The anatomical split is cleaner on paper than in clinic. Uveitis is classified by the primary site (anterior, intermediate, posterior, panuveitis), and posterior disease may be painless with floaters and visual loss only. Infection (herpes viruses, syphilis, tuberculosis, toxoplasmosis) and masquerade syndromes such as lymphoma must be excluded before immunosuppression. Juvenile idiopathic arthritis uveitis is typically silent in a white eye, which is why children are screened rather than waiting for symptoms.",
  },
  normal: {
    beginner: "The white of the eye is a tough coat that keeps the eye's shape. Inside it, the iris controls the pupil, and the fluid in the front of the eye is normally perfectly clear.",
    student:
      "The episclera is a thin vascular layer beneath the conjunctiva; the sclera is dense, relatively avascular collagen. The uvea (iris, ciliary body, choroid) is highly vascular. A blood-aqueous barrier keeps protein and cells out of the aqueous so it remains optically clear, and the eye is a site of relative immune privilege.",
    advanced: "Immune privilege relies on tight barriers, a lack of lymphatic drainage inside the globe and immunosuppressive factors in the aqueous; when it fails, bystander damage to non-regenerating tissues is costly.",
  },
  keyPoints: [
    "Mild sectoral redness, little pain, normal vision: episcleritis.",
    "Severe boring pain that wakes from sleep, with a tender globe: scleritis; look for systemic disease.",
    "Pain, photophobia, ciliary flush and a small irregular pupil: anterior uveitis.",
    "Scleritis and uveitis: same-day ophthalmology.",
    "Uveitis: topical steroid plus cycloplegic; scleritis needs systemic treatment.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Systemic immune disease, HLA-B27, infection or no identifiable cause",
      why: {
        beginner: "Often the body's defence system is overactive elsewhere too, for example in the joints or bowel. Often no cause is found.",
        student: "Scleritis: rheumatoid arthritis, granulomatosis with polyangiitis and other vasculitides. Uveitis: HLA-B27 spondyloarthritis, inflammatory bowel disease, sarcoidosis, Behcet disease, juvenile idiopathic arthritis, infection. Many cases are idiopathic.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Immune-mediated inflammation of one coat of the eye",
      from: [{ id: "trigger", verb: "drives", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Immune cells attack part of the eye wall as if it were foreign. Exactly why the eye is chosen is not fully understood.",
        student: "T-cell and immune complex-mediated inflammation targets the episclera, sclera or uvea. The precise antigenic trigger is unknown in most cases.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "episcleral",
      kind: "sign",
      label: "Sectoral redness that blanches (episcleritis)",
      from: [{ id: "inflame", verb: "in the superficial layer dilates vessels, giving", type: "causes" }],
      why: {
        beginner: "Surface vessels widen in one patch. It looks alarming but hardly hurts.",
        student: "Superficial episcleral vessels dilate; they are mobile over the sclera and constrict with topical phenylephrine. Vision is normal and discomfort is mild.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "scleral",
      kind: "symptom",
      label: "Severe boring pain and tender globe (scleritis)",
      from: [{ id: "inflame", verb: "in the deep scleral vessels causes", type: "causes" }],
      why: {
        beginner: "Swelling inside the tight, tough white coat is intensely painful, like toothache in the eye.",
        student: "Vasculitis of the deep vascular plexus causes oedema within inelastic, richly innervated sclera: deep pain radiating to brow and jaw, worse on eye movement and at night, with dusky redness that does not blanch.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Blood-aqueous barrier breaks down (uveitis)",
      from: [{ id: "inflame", verb: "in the iris and ciliary body causes", type: "causes" }],
      predict: "Protein and white cells leak into the normally clear fluid behind the cornea. What would you expect to see with a slit lamp, and what might the sticky fluid do to the iris?",
      why: {
        beginner: "Leaky vessels in the iris let cells and protein into the clear fluid at the front of the eye.",
        student: "Inflamed uveal vessels leak protein and leucocytes into the aqueous; the iris sphincter and ciliary muscle go into spasm.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "cells",
      kind: "lab",
      label: "Cells and flare on slit-lamp examination",
      from: [{ id: "barrier", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "Under the microscope the fluid looks like dust in a sunbeam.",
        student: "Cells are leucocytes floating in the aqueous; flare is light scattered by protein. Cells deposit on the corneal endothelium as keratic precipitates or settle as a hypopyon.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "photophobia",
      kind: "symptom",
      label: "Aching eye, photophobia and blurred vision",
      from: [{ id: "barrier", verb: "with ciliary spasm causes", type: "causes" }],
      why: {
        beginner: "The inflamed iris hurts every time it moves, so bright light and focusing are painful.",
        student: "Ciliary and sphincter spasm cause pain on accommodation and in light (including light shone in the other eye); turbid aqueous blurs vision. Redness is circumcorneal because the ciliary vessels are involved.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "synechiae",
      kind: "sign",
      label: "Small, irregular pupil from posterior synechiae",
      from: [{ id: "barrier", verb: "lets fibrin glue iris to lens, giving", type: "causes" }],
      why: {
        beginner: "The sticky iris glues itself to the lens behind it, so the pupil is small and misshapen.",
        student: "Miosis from sphincter spasm brings iris and lens together and fibrin forms adhesions. Dilating drops break or prevent them.",
      },
      claims: ["EYE-INF-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Glaucoma, cataract, macular oedema or scleral thinning",
      from: [
        { id: "synechiae", verb: "can block aqueous flow, causing", type: "risk" },
        { id: "scleral", verb: "if necrotising leads to", type: "risk" },
      ],
      why: {
        beginner: "Repeated or untreated inflammation can raise the eye pressure, cloud the lens, swell the retina or thin the wall of the eye.",
        student: "Synechiae and inflammatory debris obstruct outflow (secondary glaucoma); inflammation and steroid cause cataract; cystoid macular oedema reduces acuity; necrotising scleritis thins the sclera and can perforate.",
      },
      claims: ["EYE-INF-010"],
    },
  ],
  mindMap: [
    { label: "Episcleritis", items: ["Sectoral redness", "Mild discomfort", "Blanches with phenylephrine", "Self-limiting"] },
    { label: "Scleritis", items: ["Severe boring pain", "Tender globe", "Rheumatoid arthritis", "Granulomatosis with polyangiitis", "Systemic treatment"] },
    { label: "Anterior uveitis", items: ["Photophobia", "Ciliary flush", "Irregular pupil", "Cells and flare", "Topical steroid and cycloplegic"] },
    { label: "Uveitis associations", items: ["HLA-B27 spondyloarthritis", "Inflammatory bowel disease", "Sarcoidosis", "Behcet disease", "Juvenile idiopathic arthritis"] },
    { label: "Complications", items: ["Posterior synechiae", "Secondary glaucoma", "Cataract", "Macular oedema", "Scleral perforation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Aching eye with photophobia and blurred vision (uveitis)", node: "photophobia", presents: ["eye-pain-discomfort"], claims: ["EYE-INF-010"] },
      { text: "Severe deep pain that wakes from sleep and radiates to the brow or jaw (scleritis)", node: "scleral", presents: ["eye-pain-discomfort"] },
      { text: "Red patch with mild grittiness and normal vision (episcleritis)", node: "episcleral", presents: ["red-eye"] },
      { text: "Reduced vision or floaters", node: "complications", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Back pain, joint symptoms, bowel symptoms, mouth ulcers or rash", node: "trigger" },
    ],
    signs: [
      { text: "Circumcorneal (ciliary) injection", node: "photophobia", presents: ["red-eye"] },
      { text: "Small, irregular or poorly reactive pupil", node: "synechiae" },
      { text: "Dusky, violaceous redness with a tender globe that does not blanch", node: "scleral" },
      { text: "Mobile superficial redness that blanches with phenylephrine", node: "episcleral" },
    ],
    labs: [
      { text: "Anterior chamber cells and flare, keratic precipitates or hypopyon", node: "cells" },
      { text: "Screening for systemic disease directed by the history", node: "trigger" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, pupil examination and fluorescein staining",
        shows: {
          beginner: "Whether sight is affected, whether the pupil is misshapen, and that there is no scratch or ulcer on the front of the eye.",
          student: "Reduced acuity, pain, photophobia or an abnormal pupil mark a red eye that needs same-day referral. Fluorescein excludes a corneal cause.",
        },
        node: "synechiae",
        claims: ["EYE-INF-001", "EYE-INF-020"],
      },
    ],
    confirmatory: [
      { test: "Slit-lamp examination and intraocular pressure by ophthalmology", shows: "Cells, flare, keratic precipitates and synechiae confirm anterior uveitis; depth of vascular congestion and the phenylephrine test separate episcleritis from scleritis. Pressure may be raised or low.", node: "cells", claims: ["EYE-INF-001", "EYE-INF-020"] },
      { test: "Dilated fundus examination", shows: "Intermediate or posterior involvement and macular oedema.", node: "complications", claims: ["EYE-INF-001", "EYE-INF-020"] },
    ],
    definitive: [
      { test: "Targeted systemic work-up for recurrent, bilateral or severe disease, and for scleritis", shows: "Guided by the history: for example inflammatory markers, HLA-B27, autoantibodies including antineutrophil cytoplasmic antibodies, chest imaging for sarcoidosis, and syphilis or tuberculosis testing.", node: "trigger", claims: ["EYE-INF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected uveitis or scleritis: same-day ophthalmology assessment", claims: ["EYE-INF-001", "EYE-INF-020"] },
      { action: "Do not start topical steroid in primary care without a slit-lamp diagnosis", detail: "Steroid worsens herpetic keratitis and raises intraocular pressure in some people.", claims: ["EYE-INF-001"] },
    ],
    firstLine: [
      { action: "Anterior uveitis: intensive topical corticosteroid, tapered slowly, plus a cycloplegic (such as cyclopentolate) to relieve spasm and prevent synechiae", claims: ["EYE-INF-020"] },
      { action: "Scleritis: oral NSAID for mild non-necrotising disease; oral corticosteroid if severe or not responding", claims: ["EYE-INF-020"] },
      { action: "Episcleritis: reassurance, lubricants and simple analgesia; it usually settles within a couple of weeks", claims: ["EYE-INF-020"] },
    ],
    definitive: [
      { action: "Identify and treat associated systemic disease with rheumatology or other relevant specialties", claims: ["EYE-INF-020"] },
      { action: "Monitor intraocular pressure and for cataract and macular oedema during steroid treatment", claims: ["EYE-INF-020"] },
    ],
    escalation: [
      { action: "Recurrent, posterior or sight-threatening uveitis, and necrotising scleritis: systemic corticosteroid with steroid-sparing immunosuppression or a biologic under specialist care", claims: ["EYE-INF-020"] },
    ],
  },
  reasoning: [
    { answer: "The sclera is a tough avascular coat, the episclera a thin vascular layer over it, and the uvea a vascular layer whose barrier keeps the aqueous clear." },
    { answer: "Immune-mediated inflammation, often linked to systemic disease, targets one of these layers." },
    { answer: "Superficial inflammation only reddens; deep scleral inflammation causes pain and necrosis; uveal inflammation leaks cells and protein, causing spasm, adhesions and raised pressure." },
    { answer: "Episcleritis: painless red patch. Scleritis: severe boring pain. Anterior uveitis: pain, photophobia, ciliary flush and an irregular pupil." },
    { answer: "Conjunctivitis, keratitis, acute angle-closure glaucoma, subconjunctival haemorrhage, endophthalmitis." },
    { answer: "Reduced vision, marked pain, photophobia, an abnormal pupil or a tender globe mean same-day ophthalmology." },
    { answer: "Suppress inflammation at the right depth: nothing or lubricants for episcleritis, topical steroid and cycloplegic for uveitis, systemic treatment for scleritis; then look for the systemic cause." },
    { answer: "Infection, posterior involvement, necrotising scleritis or a child with juvenile idiopathic arthritis change the urgency, the work-up and the treatment." },
  ],
  twist: {
    change: "A 58-year-old woman with long-standing rheumatoid arthritis has a red eye, but her pain is deep and severe, wakes her at 3 am, and the eye is tender to touch through the lid. The pupil is normal and the redness does not blanch with phenylephrine.",
    consequence: "This is scleritis, not uveitis or episcleritis: drops will not control it. She needs same-day ophthalmology, systemic anti-inflammatory treatment and review of her rheumatoid disease, because scleritis can signal active systemic vasculitis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the pupil becomes small and irregular in acute anterior uveitis and why a dilating drop is part of treatment.",
      prompt: "Follow the protein and the iris muscle.",
      keyPoints: ["Blood-aqueous barrier breaks down", "Sphincter spasm causes miosis", "Fibrin sticks iris to lens (posterior synechiae)", "Cycloplegic relieves spasm and pulls iris away from lens"],
      model: "Inflamed iris vessels leak protein and cells into the aqueous and the sphincter goes into spasm, so the pupil is small and the iris lies against the lens. Fibrin forms adhesions (posterior synechiae), making the pupil irregular. A cycloplegic paralyses the sphincter and ciliary muscle, which relieves pain and dilates the pupil so adhesions break or do not form.",
      rule: "Sticky aqueous plus small pupil equals synechiae.",
    },
    q2: {
      kind: "recognition",
      stem: "A 35-year-old woman notices a red wedge on the outer white of one eye. It is mildly gritty, vision is normal, there is no discharge and no photophobia. The redness blanches after a drop of phenylephrine.",
      prompt: "What is the diagnosis and the outlook?",
      keyPoints: ["Sectoral redness", "Minimal discomfort, normal vision", "Blanches with phenylephrine", "Self-limiting"],
      model: "Episcleritis. Superficial vessels are involved, so the redness blanches and the eye is comfortable with normal vision. It settles by itself; lubricants or simple analgesia are enough.",
      answerLabel: "Episcleritis",
      rule: "Red, comfortable, blanches: episcleritis.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old man has a red eye with severe, deep pain radiating to the jaw that keeps him awake. The globe is tender and the redness has a bluish tinge.",
      lead: "Which feature best separates this from episcleritis?",
      options: [
        { text: "Severe pain with a tender globe", why: "Correct. Deep, boring pain and tenderness mark scleritis; episcleritis is only mildly uncomfortable." },
        { text: "Redness in one sector", why: "Both can be sectoral.", errorType: "discrimination" },
        { text: "Absence of discharge", why: "Neither produces purulent discharge.", errorType: "discrimination" },
        { text: "Watering", why: "Non-specific in any red eye.", errorType: "reading" },
        { text: "A history of recurrence", why: "Both recur.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pain severity and globe tenderness, with redness that does not blanch, distinguish scleritis.",
      rule: "Pain that wakes: scleritis.",
    },
    q4: {
      kind: "management",
      stem: "A 27-year-old with ankylosing spondylitis has a painful, photophobic red eye. Slit-lamp examination shows anterior chamber cells and flare; the cornea does not stain.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Topical corticosteroid and a cycloplegic drop", why: "Correct. Steroid suppresses inflammation; the cycloplegic relieves spasm and prevents synechiae." },
        { text: "Topical chloramphenicol", why: "Treats bacterial conjunctivitis, not sterile intraocular inflammation.", errorType: "application" },
        { text: "Pilocarpine drops", why: "Constricts the pupil, worsening spasm and synechiae.", errorType: "mechanism" },
        { text: "Oral aciclovir", why: "There is no evidence of herpetic disease here.", errorType: "knowledge" },
        { text: "Lubricating drops only", why: "Adequate for episcleritis, not uveitis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Standard treatment of acute anterior uveitis is topical steroid plus cycloplegic under ophthalmology supervision.",
      rule: "Uveitis: steroid and dilate.",
    },
    q5: {
      kind: "investigation",
      stem: "A 6-year-old girl with oligoarticular juvenile idiopathic arthritis has no eye symptoms and her eyes look white.",
      lead: "What is the most appropriate approach to her eyes?",
      options: [
        { text: "Regular slit-lamp screening by ophthalmology", why: "Correct. Uveitis in juvenile idiopathic arthritis is typically silent until vision is damaged." },
        { text: "Review only if the eye becomes red or painful", why: "The eye is often white and painless despite active inflammation.", errorType: "knowledge" },
        { text: "Prophylactic steroid drops", why: "Not given without diagnosed inflammation; steroid has ocular side effects.", errorType: "application" },
        { text: "Annual visual acuity check at school", why: "Acuity falls only after complications develop.", errorType: "sequencing" },
        { text: "Fundus photography by the GP", why: "Anterior chamber inflammation is seen with a slit lamp, not on a fundus photograph.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Chronic anterior uveitis in juvenile idiopathic arthritis is asymptomatic, so children are screened.",
      rule: "Juvenile arthritis: screen the quiet eye.",
    },
  },
  levels: {
    "Systemic immune disease, HLA-B27, infection or no identifiable cause": { beginner: "An overactive immune system, or no clear cause" },
    "Immune-mediated inflammation of one coat of the eye": { beginner: "One layer of the eye wall becomes inflamed" },
    "Sectoral redness that blanches (episcleritis)": { beginner: "A red patch on the surface that hardly hurts" },
    "Severe boring pain and tender globe (scleritis)": { beginner: "Deep, severe pain in the white coat" },
    "Blood-aqueous barrier breaks down (uveitis)": { beginner: "Cells and protein leak into the clear fluid" },
    "Cells and flare on slit-lamp examination": { beginner: "The fluid looks dusty under the microscope" },
    "Aching eye, photophobia and blurred vision": { beginner: "Aching eye that dislikes light" },
    "Small, irregular pupil from posterior synechiae": { beginner: "The iris sticks to the lens, so the pupil is misshapen" },
    "Glaucoma, cataract, macular oedema or scleral thinning": { beginner: "Pressure, clouding, swelling or thinning that harms sight" },
  },
  enquiry: {
    opening: "A gene found on almost every cell in the body is linked to inflammation in just a few places: the spine, the entheses and the front of the eye.",
    questions: [
      {
        question: "Why does HLA-B27 predispose to inflammation of the iris?",
        status: "unknown",
        answer: {
          beginner: "People who carry this gene are more likely to get both a stiff inflamed spine and attacks of iritis. Nobody yet knows exactly why the gene picks on these tissues.",
          student: "HLA-B27 is strongly associated with acute anterior uveitis and with axial spondyloarthritis, but most carriers never develop either. Proposed explanations include presentation of an arthritogenic or uveitogenic peptide, misfolding of the molecule causing a cellular stress response, and altered responses to gut bacteria.",
          advanced: "None of the hypotheses (arthritogenic peptide, heavy-chain misfolding and the unfolded protein response, heavy-chain homodimers engaging innate receptors, or gut dysbiosis) accounts for the tissue specificity or the abrupt, unilateral, alternating attacks. The association is established; the mechanism is not.",
        },
        discriminate: "Identifying a specific peptide presented by HLA-B27 in affected eyes, or showing that blocking the stress-response pathway prevents attacks, would favour one explanation over the others.",
        limits: "Most evidence comes from genetic association and animal models; human ocular tissue from acute attacks is rarely available.",
        claims: ["EYE-INF-010"],
      },
    ],
  },
  sources: [S.cksUveitis, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-INF-010", text: "Anatomy of episclera, sclera and uvea; the blood-aqueous barrier and immune privilege; clinical features that separate episcleritis, scleritis and anterior uveitis (pain, blanching with phenylephrine, ciliary injection, cells and flare, keratic precipitates, posterior synechiae); systemic associations including rheumatoid arthritis, granulomatosis with polyangiitis, HLA-B27 spondyloarthritis, sarcoidosis, Behcet disease and juvenile idiopathic arthritis; complications; hypotheses for the HLA-B27 association. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-INF-001", text: "Uveitis is inflammation of the iris, ciliary body and choroid, classified as anterior (most common), intermediate, posterior or panuveitis; more than half is idiopathic, the rest linked to autoimmune disease, infection, trauma or neoplasia. Acute anterior uveitis: dull ache worse when the pupil constricts, redness, photophobia, blurred vision and watering; intermediate and posterior uveitis: blurred vision and floaters without pain. Examination: perilimbal (ciliary) injection, reduced acuity, small pupil, direct and consensual photophobia; pressure may be normal or low, rising as inflammation settles. Diagnosis needs slit-lamp examination and dilated fundoscopy, so uveitis is managed by ophthalmology: refer the same day for new or recurrent suspected uveitis; primary care may continue treatment under shared care.", source: "nice-cks-uveitis", locator: "CKS Uveitis: Summary", review: "unreviewed" },
    { id: "EYE-INF-020", text: "Fluorescein staining; systemic work-up and scleritis; topical corticosteroid and cycloplegic regimen; scleritis and episcleritis treatment; monitoring for pressure, cataract and macular oedema; systemic and biologic treatment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
