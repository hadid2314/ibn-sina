import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Rosacea. Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const rosacea: TopicPage = {
  slug: "rosacea",
  vignette: {
    text:
      "A 44-year-old fair-skinned woman has had a red face for two years. Her cheeks and nose flush easily with hot drinks, wine and warm rooms, and the redness now stays between flushes. Over the last few months she has had crops of small red bumps and pus-filled spots on her cheeks and chin. There are fine visible vessels on her cheeks but no blackheads. Her eyes often feel gritty.",
    question: "Why does her face flush and stay red, and what separates these spots from acne?",
    reveal:
      "Papulopustular rosacea with background erythema, telangiectasia and probable ocular involvement. Facial vessels and the skin's innate immune system over-react to everyday triggers, giving flushing, fixed redness and inflammatory spots. The absence of comedones, the central facial distribution and the flushing separate it from acne. Advise trigger avoidance, sun protection and gentle skin care, treat the spots with a topical agent such as ivermectin, and manage the eyes with lid hygiene.",
  },
  summary: {
    beginner:
      "Rosacea is a long-term skin condition of the central face. The skin flushes easily, stays red, shows fine blood vessels and may break out in red bumps and pus spots. It is not acne and not an infection. Avoiding triggers, sunscreen, and creams or tablets control it.",
    student:
      "A chronic relapsing inflammatory disorder of the central face (cheeks, nose, chin, forehead), typically from the third or fourth decade, more visible in fair skin. Features: flushing, persistent erythema, telangiectasia, papules and pustules without comedones, phymatous change (rhinophyma, mainly in men) and ocular rosacea (blepharitis, dry gritty eyes, rarely keratitis). Triggers: sunlight, heat, alcohol, hot drinks, spicy food, exercise, stress, topical corticosteroids. Management: trigger avoidance, daily sun protection, emollients and gentle cleansing; persistent erythema: topical brimonidine; papules and pustules: topical ivermectin (alternatives metronidazole or azelaic acid), adding oral doxycycline when more severe; laser or intense pulsed light for telangiectasia; surgery or laser for rhinophyma.",
    advanced:
      "Current models combine dysregulated innate immunity (increased cathelicidin peptide activity), neurovascular hyper-reactivity through sensory transient receptor potential channels, and an inflammatory response to Demodex mites and their bacteria. None explains every case, and the older subtype classification has given way to describing each person's features (phenotypes), because they overlap and do not progress in a fixed order. Topical corticosteroids suppress briefly and then worsen the disease.",
  },
  normal: {
    beginner: "Facial skin has many small blood vessels that widen briefly with heat, exercise or embarrassment and then return to normal.",
    student:
      "Facial vessels are numerous and superficial, under autonomic and local neuropeptide control. Transient flushing dissipates heat. The innate immune system of the skin responds to microbes and ultraviolet injury with short-lived inflammation.",
    advanced: "Antimicrobial peptides such as cathelicidin are processed by skin proteases; their fragments are both antimicrobial and pro-inflammatory, so regulation of processing limits inflammation.",
  },
  keyPoints: [
    "Central facial flushing, fixed redness, telangiectasia, papules and pustules.",
    "No comedones: this separates rosacea from acne.",
    "Triggers: sun, heat, alcohol, hot or spicy food, stress, topical steroids.",
    "Topical ivermectin for spots, brimonidine for redness; oral doxycycline if more severe.",
    "Eye pain, photophobia or reduced vision in ocular rosacea: urgent ophthalmology.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Susceptible skin exposed to sun, heat, alcohol",
      why: {
        beginner: "Some people's facial skin over-reacts to sunlight, warmth, alcohol, spicy food and stress.",
        student: "Fair skin, family history and cumulative ultraviolet exposure predispose; triggers include heat, alcohol, hot drinks, spicy food, exercise, emotion and topical corticosteroids.",
      },
      claims: ["SK-ROS-010"],
    },
    {
      id: "neurovascular",
      kind: "process",
      label: "Neurovascular hyper-reactivity",
      from: [{ id: "trigger", verb: "provokes", type: "causes" }],
      why: {
        beginner: "Nerves in the skin tell the facial blood vessels to open too readily and for too long.",
        student: "Sensory nerve channels respond to heat and irritants and release vasoactive neuropeptides, causing vasodilatation and neurogenic inflammation.",
      },
      claims: ["SK-ROS-010"],
    },
    {
      id: "flush",
      kind: "symptom",
      label: "Flushing, burning and stinging",
      from: [{ id: "neurovascular", verb: "is felt as", type: "causes" }],
      why: "Episodes of facial redness and warmth lasting minutes, with skin that stings on contact with cosmetics or cleansers.",
      claims: ["SK-ROS-010"],
    },
    {
      id: "erythema",
      kind: "sign",
      label: "Persistent erythema and telangiectasia",
      from: [{ id: "neurovascular", verb: "repeated over years leaves", type: "causes" }],
      predict: "If vessels are opened again and again for years, what would you expect to see on the cheeks between flushes?",
      why: {
        beginner: "After years of flushing the vessels stay wide and become visible as fine red lines.",
        student: "Fixed dilatation of superficial vessels with dermal oedema and sun damage gives centrofacial erythema and telangiectasia, sparing the periocular skin. Redness is harder to see in darker skin; ask about warmth and stinging.",
      },
      claims: ["SK-ROS-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Innate immune over-activity around follicles",
      from: [{ id: "trigger", verb: "also activates", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The skin's first-line defences are switched on too strongly, possibly reacting to tiny mites that live in hair follicles.",
        student: "Increased cathelicidin processing and a response to Demodex mites are proposed drivers of perifollicular inflammation; their relative importance is not settled.",
      },
      claims: ["SK-ROS-010"],
    },
    {
      id: "papules",
      kind: "sign",
      label: "Papules and pustules without comedones",
      from: [{ id: "immune", verb: "produces", type: "causes" }],
      why: {
        beginner: "Red bumps and pus spots appear on the cheeks, nose, chin and forehead, but there are no blackheads.",
        student: "Inflammatory lesions arise around follicles rather than from blocked ducts, so comedones are absent.",
      },
      claims: ["SK-ROS-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "No diagnostic test: autoantibodies negative",
      from: [{ id: "erythema", verb: "is investigated only to exclude mimics, showing", type: "reveals" }],
      why: {
        beginner: "Rosacea is diagnosed by looking. Blood tests are normal and are only done if another cause such as lupus is possible.",
        student: "Clinical diagnosis. Antinuclear antibodies or a biopsy are requested only when lupus or another dermatosis is suspected.",
      },
      claims: ["SK-ROS-010"],
    },
    {
      id: "phyma",
      kind: "complication",
      label: "Rhinophyma",
      from: [{ id: "immune", verb: "chronic inflammation leads to", type: "risk" }],
      why: {
        beginner: "In some people, mostly men, the skin of the nose slowly thickens and becomes bulbous.",
        student: "Sebaceous gland hyperplasia and fibrosis thicken the skin, usually of the nose. It is not caused by alcohol.",
      },
      claims: ["SK-ROS-010"],
    },
    {
      id: "ocular",
      kind: "complication",
      label: "Ocular rosacea and keratitis",
      from: [{ id: "immune", verb: "at the lid margins causes", type: "risk" }],
      why: {
        beginner: "The eyelid edges become inflamed, so the eyes feel dry and gritty. Rarely the clear front of the eye is damaged.",
        student: "Meibomian gland dysfunction and blepharitis give an unstable tear film; keratitis threatens sight and may occur with little skin disease.",
      },
      claims: ["SK-ROS-010"],
    },
  ],
  mindMap: [
    { label: "Features", items: ["Flushing", "Persistent erythema", "Telangiectasia", "Papules and pustules", "Rhinophyma", "Ocular disease"] },
    { label: "Triggers", items: ["Sunlight", "Heat", "Alcohol", "Hot drinks", "Spicy food", "Exercise", "Stress", "Topical corticosteroids"] },
    { label: "Mimics", items: ["Acne vulgaris", "Seborrhoeic dermatitis", "Lupus malar rash", "Perioral dermatitis", "Contact dermatitis", "Carcinoid flushing"] },
    { label: "Treatment", items: ["Sun protection", "Gentle skin care", "Brimonidine", "Ivermectin", "Metronidazole", "Azelaic acid", "Doxycycline", "Laser"] },
  ],
  presentation: {
    symptoms: [
      { text: "Easy flushing of the face with heat, alcohol or emotion", node: "flush" },
      { text: "Burning or stinging, sensitive skin", node: "flush" },
      { text: "Red bumps and pus spots on the central face", node: "papules", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Gritty, dry, red eyes; painful eye or blurred vision is a red flag", node: "ocular", presents: ["red-eye", "eye-pain-discomfort"] },
    ],
    signs: [
      { text: "Central facial erythema with telangiectasia", node: "erythema" },
      { text: "Papules and pustules, no comedones", node: "papules" },
      { text: "Thickened, bulbous nose", node: "phyma", presents: ["skin-lesion"] },
      { text: "Blepharitis and conjunctival redness", node: "ocular" },
    ],
    labs: [{ text: "No abnormal tests; antinuclear antibodies negative when checked", node: "tests" }],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis: history of triggers and examination of face and eyes",
        shows: {
          beginner: "The pattern on the face makes the diagnosis; no test is needed.",
          student: "Persistent centrofacial erythema or phymatous change is diagnostic on its own; flushing, papules and pustules, telangiectasia and eye features support it. Ask about topical steroid use.",
        },
        node: "erythema",
        claims: ["SK-ROS-001"],
      },
    ],
    confirmatory: [
      { test: "Antinuclear antibodies when a malar rash, photosensitivity or systemic symptoms suggest lupus", shows: "Rosacea does not cause positive autoantibodies; lupus spares the nasolabial folds and lacks pustules.", node: "tests", claims: ["SK-ROS-020"] },
    ],
    definitive: [
      { test: "Skin biopsy in atypical or treatment-resistant cases", shows: "Excludes lupus, sarcoidosis and other mimics; findings in rosacea itself are non-specific.", node: "tests", claims: ["SK-ROS-020"] },
      { test: "Ophthalmic slit-lamp examination when eye symptoms are significant", shows: "Blepharitis, meibomian gland disease and corneal involvement.", node: "ocular", claims: ["SK-ROS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Eye pain, photophobia or reduced vision: urgent ophthalmology review for possible keratitis", claims: ["SK-ROS-001", "SK-ROS-020"] },
      { action: "Stop any topical corticosteroid on the face, warning that redness may flare briefly", claims: ["SK-ROS-020"] },
    ],
    firstLine: [
      { action: "Identify and avoid triggers; daily broad-spectrum high-factor sunscreen; soap-free cleanser and non-oily emollient; cosmetic camouflage if wanted", claims: ["SK-ROS-001"] },
      { action: "Mild to moderate papules and pustules: topical ivermectin first line; alternatives include topical metronidazole or azelaic acid", claims: ["SK-ROS-001", "SK-ROS-020"] },
      { action: "Persistent erythema: topical brimonidine used as needed, warning of rebound redness", claims: ["SK-ROS-001"] },
      { action: "Ocular symptoms: lid hygiene and lubricating eye drops", claims: ["SK-ROS-001"] },
    ],
    definitive: [
      { action: "Moderate to severe papulopustular disease: add a course of oral doxycycline to topical treatment, then maintain with topical treatment", claims: ["SK-ROS-001"] },
      { action: "Telangiectasia: vascular laser or intense pulsed light, which is often not available on the NHS", claims: ["SK-ROS-001", "SK-ROS-020"] },
    ],
    escalation: [
      { action: "Refer to dermatology if not responding, if the diagnosis is uncertain or for rhinophyma (laser or surgical reshaping); specialists may use low-dose isotretinoin", claims: ["SK-ROS-001", "SK-ROS-020"] },
      { action: "Address psychological distress, which can be out of proportion to the visible signs", claims: ["SK-ROS-001"] },
    ],
  },
  reasoning: [
    { answer: "Facial vessels dilate briefly to lose heat and then recover; skin innate immunity responds to injury and switches off." },
    { answer: "In susceptible skin, vessels and innate immunity over-react to sunlight, heat and other triggers." },
    { answer: "Repeated flushing becomes fixed redness and visible vessels; perifollicular inflammation gives papules and pustules; later, nasal thickening and eye disease." },
    { answer: "An adult with central facial redness, flushing, telangiectasia and pustules but no comedones, often with gritty eyes." },
    { answer: "Acne vulgaris (comedones, younger, wider distribution), seborrhoeic dermatitis (scale in nasolabial folds and brows), lupus (malar rash sparing nasolabial folds, no pustules), perioral dermatitis, steroid-induced rash, carcinoid or menopausal flushing." },
    { answer: "Painful red eye or reduced vision (keratitis); flushing with diarrhoea, wheeze or systemic symptoms suggests another cause." },
    { answer: "Reduce triggers and protect from sun, then match treatment to the feature: vasoconstrictor for redness, anti-inflammatory for spots, laser for vessels, surgery for phyma." },
    { answer: "Severity, eye involvement, pregnancy (tetracyclines are avoided), topical steroid use and the degree of distress." },
  ],
  twist: {
    change: "The same woman's redness crosses the bridge of the nose but spares the nasolabial folds, has no pustules, worsens sharply after sun, and she reports mouth ulcers and painful swollen finger joints.",
    consequence: "A photosensitive malar rash with systemic features suggests systemic lupus erythematosus rather than rosacea. Check antinuclear antibodies, urinalysis and bloods and refer, instead of starting rosacea treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how repeated exposure to triggers leads to permanent redness in rosacea.",
      prompt: "Start with the nerves and vessels.",
      keyPoints: ["Triggers activate sensory nerves", "Neuropeptides dilate facial vessels: flushing", "Repeated dilatation and inflammation become fixed", "Persistent erythema and telangiectasia"],
      model: "Heat, sunlight, alcohol and other triggers activate over-sensitive sensory nerves that release vasoactive neuropeptides. Facial vessels dilate, producing a flush. Over years, repeated dilatation with local inflammation and sun damage leaves the superficial vessels permanently widened, seen as fixed erythema and telangiectasia.",
      rule: "Flush, flush, fixed.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man has redness of the cheeks and nose, visible fine vessels and scattered pustules. There are no comedones. He says spicy food and sun make it worse.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Central face", "Triggers and flushing", "Telangiectasia", "Pustules without comedones"],
      model: "Rosacea. The central facial distribution, triggers, telangiectasia and absence of comedones distinguish it from acne vulgaris.",
      answerLabel: "Rosacea",
      rule: "Pustules, no blackheads, red centre.",
    },
    q3: {
      kind: "management",
      stem: "A 38-year-old woman has mild papulopustular rosacea. She already avoids her triggers and uses sunscreen.",
      lead: "Which treatment is most appropriate to start?",
      options: [
        { text: "Topical ivermectin", why: "Correct. A standard first-line topical for papules and pustules." },
        { text: "Topical hydrocortisone", why: "Topical corticosteroids worsen rosacea.", errorType: "mechanism" },
        { text: "Oral isotretinoin", why: "A specialist option for resistant disease.", errorType: "sequencing" },
        { text: "Topical brimonidine alone", why: "Reduces erythema but does not treat papules and pustules.", errorType: "application" },
        { text: "Topical benzoyl peroxide", why: "An acne treatment that often irritates rosacea-prone skin.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Mild to moderate papulopustular rosacea is treated with a topical agent; an oral tetracycline is added for more severe disease.",
      rule: "Spots: ivermectin. Redness: brimonidine.",
    },
    q4: {
      kind: "management",
      stem: "A woman with rosacea is troubled mainly by persistent redness of her cheeks, without spots. She has an important event next week.",
      lead: "Which topical treatment targets this feature?",
      options: [
        { text: "Brimonidine gel", why: "Correct. An alpha-adrenergic agonist that constricts superficial vessels for some hours." },
        { text: "Ivermectin cream", why: "Treats inflammatory lesions rather than background erythema.", errorType: "application" },
        { text: "Clindamycin gel", why: "An acne treatment with no effect on vascular erythema.", errorType: "discrimination" },
        { text: "Betamethasone cream", why: "Potent steroids on the face cause telangiectasia and rebound.", errorType: "mechanism" },
        { text: "Calcipotriol ointment", why: "A psoriasis treatment that irritates facial skin.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Brimonidine temporarily reduces erythema by vasoconstriction; warn about rebound redness. It does not remove telangiectasia, which needs laser.",
      rule: "Redness is vascular: constrict.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 25-year-old has facial papules and pustules. Which finding favours acne vulgaris over rosacea?",
      lead: "Choose one.",
      options: [
        { text: "Open and closed comedones", why: "Correct. Comedones are the hallmark of acne and are absent in rosacea." },
        { text: "Flushing with hot drinks", why: "Typical of rosacea.", errorType: "discrimination" },
        { text: "Telangiectasia on the cheeks", why: "Typical of rosacea.", errorType: "discrimination" },
        { text: "Gritty eyes with blepharitis", why: "Suggests ocular rosacea.", errorType: "knowledge" },
        { text: "Lesions confined to the central face", why: "Rosacea is centrofacial; acne often involves the back and chest too.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Acne arises from blocked pilosebaceous ducts, so comedones are present; rosacea is perifollicular inflammation with vascular features.",
      rule: "Comedones mean acne.",
    },
  },
  levels: {
    "Susceptible skin exposed to sun, heat, alcohol": { beginner: "Sensitive skin meets sun, heat or alcohol" },
    "Neurovascular hyper-reactivity": { beginner: "Face vessels open too easily" },
    "Flushing, burning and stinging": { beginner: "The face flushes and stings" },
    "Persistent erythema and telangiectasia": { beginner: "Redness that stays, with fine red lines" },
    "Innate immune over-activity around follicles": { beginner: "Skin defences over-react" },
    "Papules and pustules without comedones": { beginner: "Red bumps and pus spots, no blackheads" },
    "No diagnostic test: autoantibodies negative": { beginner: "Tests are normal" },
    "Rhinophyma": { beginner: "Thickened, bulbous nose" },
    "Ocular rosacea and keratitis": { beginner: "Sore, gritty eyes" },
  },
  enquiry: {
    opening: "Everyone carries Demodex mites in their facial follicles, yet an anti-mite cream helps rosacea.",
    questions: [
      {
        question: "Do Demodex mites cause rosacea, or do they simply thrive in rosacea skin?",
        status: "debated",
        answer: {
          beginner: "Tiny harmless mites live on almost every adult face. People with rosacea tend to have more of them, but nobody is sure whether the mites start the problem or just like the inflamed skin.",
          student: "Mite density is higher on average in rosacea, and ivermectin, which is both anti-parasitic and anti-inflammatory, is effective. But mites are near-universal in adults, so they cannot be a sufficient cause, and an abnormal host immune response is needed.",
          advanced: "Proposed mechanisms include activation of innate pattern-recognition receptors by mite chitin or mite-associated bacteria, amplifying cathelicidin-driven inflammation. Because ivermectin has anti-inflammatory actions independent of mite killing, its efficacy does not settle causation.",
        },
        discriminate: "A treatment that kills mites without anti-inflammatory action, compared with one that is anti-inflammatory without killing mites, would separate the two explanations.",
        limits: "Mite counts vary with sampling method and site, and most data are cross-sectional.",
        claims: ["SK-ROS-010"],
      },
    ],
  },
  sources: [S.cksRosacea, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-ROS-010", text: "Facial vascular control; triggers; neurovascular hyper-reactivity, cathelicidin and Demodex hypotheses; flushing, persistent erythema, telangiectasia, papules and pustules without comedones; phymatous and ocular disease; differentiation from acne and lupus; worsening with topical corticosteroids. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-ROS-001", text: "Rosacea is a chronic inflammatory centrofacial condition diagnosed by phenotype: at least one diagnostic feature (phymatous change, persistent erythema) or two major features (flushing, papules and pustules, telangiectasia, ocular rosacea). Ocular rosacea can cause blepharitis, chalazion, conjunctivitis, keratitis or anterior uveitis, with or without skin disease. Triggers include UV light, alcohol, smoking, spicy food, hot drinks, temperature, stress and exercise. Advise trigger avoidance, sun protection, skincare and camouflage; address psychosocial impact. First line by phenotype: topical brimonidine for persistent erythema, topical ivermectin for mild to moderate papules and pustules, adding oral doxycycline for moderate to severe papules and pustules; review response. Refer to dermatology if erythema or papules do not respond, severe telangiectasia persists or the diagnosis is uncertain; plastic surgery for non-inflamed phymatous disease; ophthalmology (urgency by judgement) for suspected keratitis or uveitis or unresponsive eye symptoms.", source: "nice-cks-rosacea", locator: "CKS Rosacea: Summary", review: "unreviewed" },
    { id: "SK-ROS-020", text: "ANA and biopsy to exclude mimics; slit-lamp examination; stopping facial corticosteroids; topical metronidazole and azelaic acid as alternatives; rebound redness with brimonidine; laser or intense pulsed light; specialist isotretinoin. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
