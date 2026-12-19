import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acne vulgaris. Teaching draft, not clinically reviewed. Investigation and management are general UK
 * teaching, not yet checked against guidance.
 */
export const acneVulgaris: TopicPage = {
  slug: "acne-vulgaris",
  vignette: {
    text:
      "A 16-year-old girl has had spots on her forehead, cheeks and upper back for two years. There are blackheads and whiteheads, many red bumps and pus-filled spots, and a few deeper tender lumps along the jaw that are leaving pitted marks. She has stopped going swimming. A face wash from the pharmacy has not helped.",
    question: "What is happening inside the hair follicles, and why does the scarring change how hard you treat?",
    reveal:
      "Acne vulgaris, moderate to severe, with early scarring. Hormones enlarge the oil glands, the follicle opening plugs with skin cells, bacteria multiply in the trapped oil and the follicle wall becomes inflamed and can burst into the dermis. Scars are permanent, so this needs effective combination treatment now (a topical retinoid with benzoyl peroxide plus a time-limited oral tetracycline), review at about 12 weeks, and early referral for oral isotretinoin if it does not settle.",
  },
  summary: {
    beginner:
      "Acne is a long-lasting condition of the oil glands attached to hair follicles, mostly on the face, chest and back. The follicle blocks, oil builds up and the spot becomes inflamed. It is very common in teenagers, is not caused by poor washing, and treatment takes weeks to work. Deep spots can scar, so they are treated early.",
    student:
      "Acne vulgaris is a chronic inflammatory disease of the pilosebaceous unit. Four linked processes: androgen-driven sebum excess, follicular hyperkeratinisation (the microcomedone), colonisation by Cutibacterium acnes (C. acnes) and inflammation. Lesions: open and closed comedones, papules, pustules, nodules and cysts; then scarring and post-inflammatory pigment change. Treatment is a 12-week course of a topical combination (a retinoid, benzoyl peroxide (BPO), a topical antibiotic, in fixed pairs), adding an oral tetracycline for moderate to severe disease; never an antibiotic alone. The combined oral contraceptive (COC) is an option in women. Oral isotretinoin is specialist treatment for severe, scarring or resistant acne and is teratogenic.",
    advanced:
      "The plug-then-bacteria sequence is a simplification: inflammatory signalling is detectable around follicles before a comedone is visible, and C. acnes is a normal commensal whose strain mix and biofilm behaviour, rather than its number, seem to matter. Retinoids act upstream by normalising follicular keratinisation; isotretinoin is the only agent that shrinks the sebaceous gland itself, which is why it can induce lasting remission.",
  },
  normal: {
    beginner: "Each hair follicle has an oil gland. The oil (sebum) flows up the follicle to the surface and keeps skin and hair supple.",
    student:
      "The pilosebaceous unit is a hair follicle with its sebaceous gland. Sebocytes break down to release sebum (holocrine secretion) under androgen control; keratinocytes lining the follicle are shed and carried out with the sebum.",
    advanced: "Sebaceous glands convert weak adrenal and gonadal androgens to dihydrotestosterone locally, so skin sensitivity matters as much as blood levels.",
  },
  keyPoints: [
    "Comedones are the hallmark; without them think of another diagnosis.",
    "Four processes: sebum, follicular plugging, C. acnes, inflammation.",
    "Never use a topical or oral antibiotic on its own; pair it with benzoyl peroxide or a retinoid.",
    "Judge treatment at about 12 weeks, not 2.",
    "Scarring, nodules or major distress: escalate early. Isotretinoin is teratogenic.",
  ],
  mechanism: [
    {
      id: "androgens",
      kind: "trigger",
      label: "Puberty: androgens act on the pilosebaceous unit",
      why: {
        beginner: "Hormones that rise at puberty switch the skin's oil glands on. Family history makes acne more likely.",
        student: "Androgens enlarge sebaceous glands and increase sebum. Genetic predisposition is strong; polycystic ovary syndrome and some medicines (corticosteroids, anabolic steroids, lithium) can drive or worsen it.",
      },
      claims: ["SK-ACN-010"],
    },
    {
      id: "sebum",
      kind: "process",
      label: "Excess sebum production",
      from: [{ id: "androgens", verb: "enlarge the gland, causing", type: "causes" }],
      why: {
        beginner: "The glands make more oil than the follicle can easily drain.",
        student: "Seborrhoea provides the lipid-rich, low-oxygen environment in which C. acnes thrives.",
      },
      claims: ["SK-ACN-010"],
    },
    {
      id: "plug",
      kind: "process",
      label: "Follicular hyperkeratinisation plugs the duct",
      from: [{ id: "androgens", verb: "and local signals cause", type: "causes" }],
      why: {
        beginner: "Skin cells lining the follicle stick together instead of shedding and form a plug.",
        student: "Abnormal shedding and cohesion of ductal keratinocytes produces the microcomedone, the precursor of every acne lesion.",
      },
      claims: ["SK-ACN-010"],
    },
    {
      id: "comedone",
      kind: "sign",
      label: "Comedones (blackheads and whiteheads)",
      from: [
        { id: "plug", verb: "traps sebum, forming", type: "causes" },
        { id: "sebum", verb: "fills", type: "causes" },
      ],
      predict: "A blackhead is dark. Is that dirt?",
      why: {
        beginner: "A blocked follicle open to the air looks black because the plug darkens in air, not because of dirt. A closed one is a small white bump.",
        student: "Open comedones are dark from oxidised melanin and lipid; closed comedones are skin-coloured papules and are the ones more likely to inflame.",
      },
      claims: ["SK-ACN-010"],
    },
    {
      id: "cacnes",
      kind: "process",
      label: "C. acnes multiplies in the blocked follicle",
      from: [{ id: "comedone", verb: "gives an airless, oily niche for", type: "causes" }],
      why: {
        beginner: "A normal skin bacterium grows well in trapped oil.",
        student: "The anaerobic commensal breaks triglycerides into free fatty acids and activates innate immunity through toll-like receptors.",
      },
      claims: ["SK-ACN-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Inflammation and rupture of the follicle wall",
      from: [{ id: "cacnes", verb: "triggers", type: "causes" }],
      why: {
        beginner: "The body reacts to the bacteria and trapped contents. If the follicle bursts, the reaction is deeper and more painful.",
        student: "Neutrophils and cytokines inflame the follicle; rupture spills keratin and sebum into the dermis, provoking a deeper foreign-body type reaction.",
      },
      claims: ["SK-ACN-010"],
    },
    {
      id: "lesions",
      kind: "sign",
      label: "Papules, pustules, nodules and cysts",
      from: [{ id: "inflammation", verb: "is seen as", type: "causes" }],
      why: "Superficial inflammation gives papules and pustules; deep dermal inflammation gives tender nodules and cysts. Distribution follows sebaceous gland density: face, chest and upper back.",
      claims: ["SK-ACN-010"],
    },
    {
      id: "hormone",
      kind: "lab",
      label: "Tests usually normal; raised androgens in a minority",
      from: [{ id: "androgens", verb: "if in true excess are shown by", type: "reveals" }],
      why: "Acne is a clinical diagnosis. Hormone tests are for women with other signs of androgen excess (irregular periods, hirsutism), where polycystic ovary syndrome is the usual cause.",
      claims: ["SK-ACN-020"],
    },
    {
      id: "scar",
      kind: "complication",
      label: "Scarring, pigment change and psychological harm",
      from: [{ id: "inflammation", verb: "if deep or prolonged leaves", type: "risk" }],
      why: {
        beginner: "Deep spots damage the skin's support layer and heal with pits or raised scars. Acne also affects mood and confidence.",
        student: "Dermal damage heals as atrophic (ice-pick, boxcar, rolling) or hypertrophic and keloid scars; post-inflammatory hyperpigmentation is prominent in darker skin. Anxiety, depression and social withdrawal are common and do not track severity closely.",
      },
      claims: ["SK-ACN-010"],
    },
  ],
  mindMap: [
    { label: "Four processes", items: ["Sebum excess", "Follicular plugging", "C. acnes", "Inflammation"] },
    { label: "Lesions", items: ["Open comedone", "Closed comedone", "Papule", "Pustule", "Nodule", "Cyst", "Scar"] },
    { label: "Aggravators", items: ["Polycystic ovary syndrome", "Corticosteroids", "Anabolic steroids", "Oily cosmetics", "Picking", "Premenstrual flare"] },
    { label: "Topical", items: ["Adapalene", "Tretinoin", "Benzoyl peroxide", "Clindamycin", "Azelaic acid"] },
    { label: "Systemic", items: ["Lymecycline", "Doxycycline", "Combined oral contraceptive", "Isotretinoin (specialist)"] },
    { label: "Look-alikes", items: ["Rosacea", "Perioral dermatitis", "Folliculitis", "Hidradenitis suppurativa"] },
  ],
  presentation: {
    symptoms: [
      { text: "Spots on the face, chest and upper back, often for months or years", node: "lesions", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Greasy skin", node: "sebum" },
      { text: "Tender deep lumps", node: "inflammation", presents: ["skin-lesion"] },
      { text: "Low mood, embarrassment, avoiding school or social events", node: "scar" },
    ],
    signs: [
      { text: "Open and closed comedones", node: "comedone" },
      { text: "Inflammatory papules and pustules; nodules and cysts in severe disease", node: "lesions" },
      { text: "Atrophic or hypertrophic scars; post-inflammatory hyperpigmentation", node: "scar" },
      { text: "Hirsutism or irregular periods pointing to androgen excess", node: "hormone" },
    ],
    labs: [
      { text: "No tests needed for typical acne", node: "hormone", claims: ["SK-ACN-020"] },
      { text: "Raised testosterone or free androgen index with polycystic ovary syndrome", node: "hormone" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: lesion types, extent, scarring and psychological impact",
        shows: {
          beginner: "Looking at the skin and asking how it affects the person is enough to make the diagnosis and choose treatment.",
          student: "Comedones confirm acne. Grade as mild to moderate or moderate to severe (nodules, widespread pustules, scarring) and ask directly about mood.",
        },
        node: "comedone",
        claims: ["SK-ACN-020"],
      },
      { test: "Medicine and cosmetic history; pregnancy plans in women", shows: "Drug-induced or aggravated acne, and whether retinoids and tetracyclines are safe to use.", node: "androgens", claims: ["SK-ACN-020"] },
    ],
    confirmatory: [
      { test: "Androgen profile and assessment for polycystic ovary syndrome, only if there are signs of androgen excess", shows: "A hormonal driver that changes treatment.", node: "hormone", claims: ["SK-ACN-020"] },
    ],
    definitive: [
      { test: "Before oral isotretinoin (specialist): pregnancy test, liver function and lipids, mental health review", shows: "Baseline safety checks for a teratogenic medicine that can raise lipids and liver enzymes.", node: "scar", claims: ["SK-ACN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acne fulminans (sudden severe ulcerating acne with fever and joint pain): same-day referral to the on-call hospital dermatology team, to be seen within 24 hours", claims: ["SK-ACN-001"] },
      { action: "Explain the condition and that benefit takes 6 to 8 weeks; a non-alkaline syndet cleanser twice daily, no oil-based or comedogenic products, remove make-up at night, avoid picking; no specific diet is proven", claims: ["SK-ACN-001"] },
    ],
    firstLine: [
      { action: "Any severity: a 12-week course of a fixed topical combination (adapalene with benzoyl peroxide, or tretinoin with clindamycin); benzoyl peroxide with clindamycin for mild to moderate acne; benzoyl peroxide alone if the others are unsuitable. Start irritating topicals on alternate days or short contact", claims: ["SK-ACN-001"] },
      { action: "Moderate to severe: topical adapalene with benzoyl peroxide (or azelaic acid) plus oral lymecycline or doxycycline (trimethoprim or a macrolide if these cannot be used); not in pregnancy or under 12", claims: ["SK-ACN-001"] },
      { action: "Do not use a topical or oral antibiotic alone, or a topical and an oral antibiotic together", claims: ["SK-ACN-001"] },
    ],
    definitive: [
      { action: "Review at 12 weeks: if clear, consider stopping the oral antibiotic and continuing topical treatment; if improved, continue up to 12 more weeks; antibiotics beyond 6 months only exceptionally. If no response, try another option (adding an oral antibiotic for moderate to severe acne)", claims: ["SK-ACN-001", "SK-ACN-020"] },
      { action: "Hormonal contraception: consider the combined pill in preference to the progestogen-only pill", claims: ["SK-ACN-001"] },
      { action: "Topical retinoids and oral tetracyclines are contraindicated in pregnancy and when planning one, so effective contraception or another treatment is needed; tetracyclines are not used under 12", claims: ["SK-ACN-001"] },
    ],
    escalation: [
      { action: "Refer for nodulocystic acne or acne conglobata or diagnostic doubt; consider referral for scarring, persistent pigment change, failure of 2 courses (mild to moderate) or of a course with an oral antibiotic (moderate to severe), or psychological distress. Oral isotretinoin over 12 years for severe resistant acne, following MHRA rules on mental health, sexual function and pregnancy prevention", claims: ["SK-ACN-001"] },
      { action: "Consider mental health referral for significant distress, self-harm or suicidal thinking, severe depression or anxiety, or body dysmorphic disorder, especially before isotretinoin", claims: ["SK-ACN-001", "SK-ACN-020"] },
    ],
  },
  reasoning: [
    { answer: "The sebaceous gland empties oil up the hair follicle, and the follicle lining sheds cleanly with it." },
    { answer: "Androgens raise sebum output while the follicle opening plugs with keratin, creating a comedone." },
    { answer: "C. acnes flourishes in the trapped sebum, the follicle inflames and may rupture, and deep inflammation scars." },
    { answer: "Comedones, papules and pustules, with nodules and cysts in severe disease, on the face, chest and back of an adolescent or young adult." },
    { answer: "Rosacea (no comedones, flushing, older adult), perioral dermatitis, folliculitis, hidradenitis suppurativa, drug-induced acneiform eruption." },
    { answer: "Acne fulminans, rapidly scarring nodulocystic disease, and severe low mood or suicidal thoughts." },
    { answer: "Hit more than one process at once: a retinoid unplugs, benzoyl peroxide and antibiotics reduce C. acnes and inflammation; give it 12 weeks; pair every antibiotic to limit resistance." },
    { answer: "Scarring, nodules, treatment failure or distress move the plan to isotretinoin; pregnancy or pregnancy plans remove retinoids and tetracyclines." },
  ],
  twist: {
    change: "The same girl is 26, and her acne began at 24 along with periods every three months and new coarse hair on her chin.",
    consequence: "Late-onset acne with signs of androgen excess needs an endocrine explanation, most often polycystic ovary syndrome: check androgens, and a hormonal treatment such as the combined pill becomes a logical part of management. Rapid onset with virilisation would need urgent assessment for an androgen-secreting tumour.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a blocked follicle becomes an inflamed, scarring nodule.",
      prompt: "Follow the four processes in order.",
      keyPoints: ["Androgens increase sebum", "Hyperkeratinisation plugs the follicle (comedone)", "C. acnes multiplies and activates innate immunity", "Follicle wall ruptures into the dermis; deep inflammation heals with scar"],
      model: "Androgens enlarge the sebaceous gland and increase sebum, while abnormal shedding of follicular keratinocytes plugs the duct to form a comedone. C. acnes multiplies in the trapped, oxygen-poor sebum and triggers inflammation. If the distended follicle ruptures, keratin and sebum enter the dermis and cause a deep reaction, a nodule, which damages collagen and heals as a scar.",
      rule: "Plug, grow, inflame, rupture.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman has facial redness, flushing with hot drinks, papules and pustules on the cheeks and nose, and visible small vessels. There are no comedones.",
      prompt: "Is this acne vulgaris?",
      keyPoints: ["No comedones", "Flushing and telangiectasia", "Central face, middle age", "Rosacea"],
      model: "No. The absence of comedones with flushing, telangiectasia and central facial papules and pustules in a middle-aged adult is rosacea.",
      answerLabel: "Rosacea",
      rule: "No comedones, not acne.",
    },
    q3: {
      kind: "management",
      stem: "A 17-year-old boy has moderate to severe acne on his face and back with many papules and pustules but no scarring. He has used nothing so far.",
      lead: "Which is the most appropriate first treatment?",
      options: [
        { text: "Topical adapalene with benzoyl peroxide plus oral lymecycline for 12 weeks", why: "Correct. Combination treatment with an oral tetracycline never used alone." },
        { text: "Oral lymecycline alone", why: "Antibiotic monotherapy drives resistance and treats only one process.", errorType: "application" },
        { text: "Topical clindamycin alone", why: "Topical antibiotic monotherapy is avoided for the same reason.", errorType: "application" },
        { text: "Topical clindamycin plus oral doxycycline", why: "Two antibiotics together add resistance pressure without benefit.", errorType: "knowledge" },
        { text: "Oral isotretinoin started in primary care", why: "Specialist-initiated, and not first line without scarring or treatment failure.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Moderate to severe acne: a topical retinoid with benzoyl peroxide plus a time-limited oral tetracycline, reviewed at about 12 weeks.",
      rule: "Never an antibiotic alone.",
    },
    q4: {
      kind: "management",
      stem: "A 22-year-old woman is about to start oral isotretinoin for scarring nodulocystic acne.",
      lead: "Which is the most important safety measure?",
      options: [
        { text: "Effective contraception with pregnancy testing before, during and after treatment", why: "Correct. Isotretinoin is highly teratogenic.", },
        { text: "Co-prescribing doxycycline to boost the effect", why: "Tetracyclines with isotretinoin raise the risk of intracranial hypertension.", errorType: "knowledge" },
        { text: "A vitamin A supplement", why: "Isotretinoin is a vitamin A derivative; adding more risks toxicity.", errorType: "mechanism" },
        { text: "Monthly chest X-ray", why: "Not a recognised monitoring need.", errorType: "guessing" },
        { text: "Sunbed sessions to dry the skin", why: "The skin is fragile and photosensitive on treatment.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The pregnancy prevention programme is the central safety requirement; mood, lipids and liver enzymes are also monitored.",
      rule: "Isotretinoin: no pregnancy.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 19-year-old man with severe acne suddenly develops painful ulcerating crusted nodules on his chest and back with fever, malaise and aching joints.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Acne fulminans", why: "Correct. Sudden ulcerating acne with systemic upset needs same-day dermatology." },
        { text: "Rosacea", why: "Central facial flushing and pustules in an older adult, without systemic illness.", errorType: "discrimination" },
        { text: "Hidradenitis suppurativa", why: "Recurrent abscesses and sinus tracts in the axillae and groins.", errorType: "discrimination" },
        { text: "Pityrosporum folliculitis", why: "Itchy uniform small papules on the trunk, not ulcerating, no fever.", errorType: "discrimination" },
        { text: "Mild comedonal acne", why: "Comedonal acne has no ulceration or systemic features.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Acne fulminans is rare, affects mainly adolescent males and is a dermatological urgency.",
      rule: "Acne plus fever and ulcers: same day.",
    },
  },
  levels: {
    "Puberty: androgens act on the pilosebaceous unit": { beginner: "Puberty hormones switch on the oil glands" },
    "Excess sebum production": { beginner: "Too much skin oil" },
    "Follicular hyperkeratinisation plugs the duct": { beginner: "Skin cells plug the follicle" },
    "Comedones (blackheads and whiteheads)": { beginner: "Blackheads and whiteheads" },
    "C. acnes multiplies in the blocked follicle": { beginner: "Skin bacteria grow in the trapped oil" },
    "Inflammation and rupture of the follicle wall": { beginner: "The follicle gets inflamed and may burst" },
    "Papules, pustules, nodules and cysts": { beginner: "Red bumps, pus spots and deep lumps" },
    "Tests usually normal; raised androgens in a minority": { beginner: "Tests are rarely needed" },
    "Scarring, pigment change and psychological harm": { beginner: "Scars, dark marks and low confidence" },
  },
  enquiry: {
    opening: "Almost every teenager has the same hormones and the same skin bacteria, yet only some get severe acne.",
    questions: [
      {
        question: "Does diet cause or worsen acne?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. Some studies link sugary foods and milk with more spots, but the effect looks small and nobody has shown that a special diet clears acne.",
          student: "Observational studies associate high glycaemic load diets and dairy, particularly skimmed milk, with acne; the proposed link is insulin and insulin-like growth factor 1 increasing sebum and keratinocyte growth. The evidence is mostly observational and inconsistent, so a specific exclusion diet is not standard advice.",
          advanced: "Associations are confounded by age, body mass and reverse causation, and dietary recall is unreliable. Small low glycaemic load trials suggest modest lesion reduction, but blinding is impossible and weight loss is a co-intervention. The mechanism is plausible; the size of any clinical effect is unsettled.",
        },
        discriminate: "A randomised dietary trial that holds weight constant and counts lesions blind would separate a direct dietary effect from the effect of weight loss.",
        limits: "Most data are self-reported and observational; no specific study is cited here.",
        claims: ["SK-ACN-010"],
      },
    ],
  },
  sources: [S.ng198, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-ACN-010", text: "Structure and androgen control of the pilosebaceous unit; the four processes of acne (sebum excess, follicular hyperkeratinisation, C. acnes, inflammation); comedone formation; lesion types and distribution; scarring, pigment change and psychological impact; drug and endocrine aggravators; differential diagnosis; the state of evidence on diet. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-ACN-001", text: "Skin care and diet advice; same-day referral for acne fulminans; referral criteria; 12-week first-line options by severity (fixed topical combinations, with oral lymecycline or doxycycline for moderate to severe acne); benzoyl peroxide alone as an alternative; no antibiotic monotherapy or topical plus oral antibiotics; review at 12 weeks and antibiotic limits; contraception and pregnancy rules; isotretinoin criteria under MHRA measures; mental health referral.", source: "nice-ng198", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1, 1.4.1 to 1.4.5, 1.5.1 to 1.5.21, table 1", review: "unreviewed" },
    { id: "SK-ACN-020", text: "Hormone tests for androgen excess; specific baseline tests before isotretinoin; topical maintenance after clearance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
