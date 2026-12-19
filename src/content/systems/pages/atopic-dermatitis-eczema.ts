import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Atopic dermatitis (atopic eczema). Teaching draft, not clinically reviewed. Investigation and management
 * are general UK teaching, not yet checked against guidance.
 */
export const atopicDermatitisEczema: TopicPage = {
  slug: "atopic-dermatitis-eczema",
  vignette: {
    text:
      "A 3-year-old boy has had dry, itchy skin since he was four months old. It began on his cheeks and now affects the creases of his elbows and behind his knees, where the skin is red, thickened and scratched. He wakes most nights scratching. His mother has hay fever and his sister has asthma. Today several patches are weeping with golden crusts.",
    question: "Why is his skin dry and itchy in the first place, and what do the golden crusts add?",
    reveal:
      "Atopic eczema with secondary bacterial infection. An inherited weakness in the skin barrier lets water out and irritants, allergens and microbes in; the immune response that follows causes itch, and scratching damages the barrier further. Staphylococcus aureus thrives on eczematous skin and causes weeping and crusting. Treat with generous emollients, a topical corticosteroid matched to severity and site, and a short course of an oral anti-staphylococcal antibiotic for the infected flare.",
  },
  summary: {
    beginner:
      "Eczema is a long-term condition in which the skin does not hold water well and lets irritants in. It becomes dry, red and very itchy, and scratching makes it worse. It usually starts in babies, often runs in families with asthma and hay fever, and comes and goes in flares. Moisturisers every day and steroid creams for flares are the main treatments.",
    student:
      "Atopic dermatitis is a chronic, relapsing, itchy inflammatory skin disease that usually begins in infancy. A defective epidermal barrier (classically filaggrin loss-of-function variants) and type 2 (Th2) immune inflammation reinforce each other through the itch-scratch cycle. Infants: face, scalp and extensor surfaces, sparing the nappy area; older children and adults: flexures, with lichenification. Diagnosis is clinical. Treatment is stepped: emollients always, topical corticosteroids (TCS) matched to severity and site, topical calcineurin inhibitors second line, then phototherapy or systemic agents under specialists. Complications: bacterial infection and eczema herpeticum, which is an emergency.",
    advanced:
      "Filaggrin variants are neither necessary nor sufficient: many carriers have normal skin and most patients in some populations carry no variant, and type 2 cytokines themselves down-regulate filaggrin, so barrier failure can be effect as well as cause. Adult and non-European disease shows different immune signatures. Targeted blockade of interleukin 4 and 13 signalling, and of Janus kinases, confirms that type 2 inflammation is a driver rather than a bystander.",
  },
  normal: {
    beginner: "The outer layer of skin works like a brick wall: flattened cells are the bricks and natural fats are the mortar. It keeps water in and germs and irritants out.",
    student:
      "The stratum corneum is made of corneocytes embedded in lipid lamellae. Filaggrin aggregates keratin and breaks down into natural moisturising factor, which holds water and keeps the surface acidic. Intact skin limits transepidermal water loss and antigen entry.",
    advanced: "Barrier function also depends on tight junctions, antimicrobial peptides and a diverse commensal microbiome.",
  },
  keyPoints: [
    "Itch is essential: eczema that does not itch is probably something else.",
    "Infants: cheeks and extensors, nappy area spared. Older: flexures.",
    "Emollients always; topical steroid strength matched to severity and site.",
    "Weeping and golden crusts: Staphylococcus aureus.",
    "Clustered punched-out erosions with fever: eczema herpeticum, same-day treatment.",
  ],
  mechanism: [
    {
      id: "genes",
      kind: "trigger",
      label: "Inherited barrier weakness and atopic tendency",
      why: {
        beginner: "Children inherit skin that makes less of its natural moisturiser, and an immune system that tends towards allergy.",
        student: "Filaggrin loss-of-function variants are the best known risk; family history of eczema, asthma or allergic rhinitis is common. Soaps, detergents, hard water, heat, infection and stress trigger flares.",
      },
      claims: ["SK-AD-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Leaky epidermal barrier and water loss",
      from: [{ id: "genes", verb: "produce", type: "causes" }],
      why: {
        beginner: "The 'mortar' between skin cells is weak, so water escapes and the skin dries and cracks.",
        student: "Reduced natural moisturising factor and lipid raises transepidermal water loss and skin pH, causing xerosis.",
      },
      claims: ["SK-AD-010"],
    },
    {
      id: "entry",
      kind: "process",
      label: "Irritants, allergens and microbes penetrate",
      from: [{ id: "barrier", verb: "allows", type: "causes" }],
      why: "Substances that intact skin excludes reach living keratinocytes and immune cells, which release alarm signals.",
      claims: ["SK-AD-010"],
    },
    {
      id: "th2",
      kind: "process",
      label: "Type 2 (Th2) inflammation in the skin",
      from: [{ id: "entry", verb: "drives", type: "causes" }],
      predict: "The inflammatory signals also reduce filaggrin. What does that do to the cycle?",
      why: {
        beginner: "The immune system overreacts, making the skin red and swollen. The inflammation weakens the barrier even more.",
        student: "Interleukins 4, 13 and 31 cause spongiosis (intercellular oedema), IgE class switching and itch, and further suppress barrier proteins, closing a vicious circle.",
      },
      claims: ["SK-AD-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Intense itch and scratching",
      from: [
        { id: "th2", verb: "stimulates itch nerves, causing", type: "causes" },
        { id: "barrier", verb: "dryness adds to", type: "worsens" },
      ],
      why: {
        beginner: "The skin itches, the child scratches, and scratching breaks the skin so it itches more.",
        student: "The itch-scratch cycle: mechanical injury releases more keratinocyte cytokines and opens the barrier. Itch disrupts sleep for the child and family.",
      },
      claims: ["SK-AD-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Dry, red, poorly defined patches; lichenification",
      from: [
        { id: "th2", verb: "is seen as", type: "causes" },
        { id: "itch", verb: "chronic rubbing thickens the skin, giving", type: "causes" },
      ],
      why: "Acute eczema is erythematous, oedematous and may vesiculate and weep; chronic eczema is thickened with accentuated skin markings. In darker skin erythema is harder to see and follicular papules and pigment change are prominent.",
      claims: ["SK-AD-010"],
    },
    {
      id: "ige",
      kind: "lab",
      label: "Raised IgE and eosinophils (not needed for diagnosis)",
      from: [{ id: "th2", verb: "is reflected by", type: "reveals" }],
      why: "Many, not all, patients have raised total IgE and specific sensitisations. These mark atopy; they do not diagnose eczema or prove a food is the cause.",
      claims: ["SK-AD-010"],
    },
    {
      id: "staph",
      kind: "complication",
      label: "Staphylococcus aureus infection",
      from: [{ id: "barrier", verb: "and scratching permit", type: "risk" }],
      why: {
        beginner: "A common skin germ settles easily on eczema and causes weeping, yellow crusts and sudden worsening.",
        student: "Reduced antimicrobial peptides and a raised pH favour S. aureus colonisation; overt infection gives weeping, pustules and honey-coloured crusts and a flare that does not respond to usual treatment.",
      },
      claims: ["SK-AD-010"],
    },
    {
      id: "herpeticum",
      kind: "complication",
      label: "Eczema herpeticum",
      from: [{ id: "barrier", verb: "lets herpes simplex spread, causing", type: "risk" }],
      why: "Herpes simplex virus disseminates across eczematous skin: rapidly spreading clustered vesicles and uniform punched-out erosions, pain, fever and malaise. It can cause keratitis and systemic illness.",
      claims: ["SK-AD-010"],
    },
  ],
  mindMap: [
    { label: "Atopic family", items: ["Eczema", "Asthma", "Allergic rhinitis", "Food allergy"] },
    { label: "Triggers", items: ["Soap and detergents", "Heat and sweat", "Wool", "Infection", "Stress", "House dust mite", "Food allergy in some infants"] },
    { label: "Sites by age", items: ["Infant: cheeks, scalp, extensors", "Child: flexures, neck, wrists, ankles", "Adult: hands, eyelids, flexures"] },
    { label: "Treatment ladder", items: ["Emollients", "Topical corticosteroids", "Topical calcineurin inhibitors", "Phototherapy", "Systemic immunosuppressants", "Biologics and JAK inhibitors"] },
    { label: "Complications", items: ["S. aureus infection", "Eczema herpeticum", "Sleep loss", "Poor growth in severe disease", "Psychological effects"] },
    { label: "Look-alikes", items: ["Seborrhoeic dermatitis", "Scabies", "Contact dermatitis", "Psoriasis", "Tinea"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itch, worse at night", node: "itch", presents: ["pruritus"] },
      { text: "Dry skin from early infancy", node: "barrier" },
      { text: "Relapsing itchy rash in the skin creases", node: "rash", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Poor sleep, tiredness and irritability", node: "itch", presents: ["sleep-problems"] },
    ],
    signs: [
      { text: "Poorly demarcated erythema, scaling, excoriation; lichenification in chronic sites", node: "rash" },
      { text: "Infant pattern: cheeks and extensor surfaces, nappy area spared", node: "rash" },
      { text: "Weeping, pustules and golden crusts", node: "staph" },
      { text: "Clustered vesicles and punched-out erosions with fever", node: "herpeticum", presents: ["fever"] },
    ],
    labs: [
      { text: "Raised total IgE or eosinophil count in many patients", node: "ige" },
      { text: "Skin swab growing S. aureus in an infected flare", node: "staph" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis: itchy skin plus flexural involvement, dry skin, early onset and personal or family history of atopy",
        shows: {
          beginner: "The pattern and the story make the diagnosis. No blood test is needed.",
          student: "In children: itchy skin plus 3 or more of flexural dermatitis now or before (cheeks and extensor surfaces at 18 months or under), dry skin in the last 12 months, asthma or hay fever (or atopy in a first-degree relative under 4) and onset under 2. In Asian, Black Caribbean and Black African children extensor, discoid or follicular patterns are more common. Assess severity and effect on sleep, school and mood.",
        },
        node: "rash",
        claims: ["SK-AD-001"],
      },
      { test: "Identify triggers and review how treatments are actually being used", shows: "Under-use of emollients and fear of steroids are common reasons for poor control.", node: "barrier", claims: ["SK-AD-020"] },
    ],
    confirmatory: [
      { test: "Bacterial swab if infection is recurrent, widespread or not responding; viral swab if eczema herpeticum is suspected", shows: "The organism and sensitivities. Do not delay antiviral treatment for the result.", node: "staph", claims: ["SK-AD-020"] },
    ],
    definitive: [
      { test: "Allergy assessment (specific IgE or skin prick tests) for infants with severe eczema and immediate food reactions or faltering growth; patch testing if contact allergy is suspected", shows: "A relevant allergen in a selected minority. Most children with mild eczema need no allergy tests; consider food allergy with immediate reactions or uncontrolled moderate to severe eczema in infants with gut symptoms or faltering growth.", node: "ige", claims: ["SK-AD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected eczema herpeticum: start systemic aciclovir immediately and refer for same-day specialist dermatology advice; same-day ophthalmology too if around the eyes", claims: ["SK-AD-001"] },
      { action: "Infected flare: short course of oral flucloxacillin (a macrolide if penicillin allergic) and continue emollient and steroid", claims: ["SK-AD-020"] },
    ],
    firstLine: [
      { action: "Unperfumed emollients in large quantities (250 to 500 g a week in children), applied often to the whole body and continued when the skin is clear; an emollient soap substitute for washing; no emollient bath additives", detail: "Paraffin-based emollients soak into clothing and bedding and are a fire hazard near naked flames or cigarettes.", claims: ["SK-AD-001"] },
      { action: "Topical corticosteroid matched to severity: mild potency (hydrocortisone) for mild eczema and for the face, moderate for moderate, potent for severe; mild on the face and neck (moderate for 3 to 5 days in a severe flare); once or twice daily to active areas only; no potent steroid under 12 months without specialist supervision", claims: ["SK-AD-001"] },
      { action: "Avoid triggers; education and a written plan for stepping treatment up and down", claims: ["SK-AD-020"] },
    ],
    definitive: [
      { action: "Topical calcineurin inhibitors (tacrolimus, pimecrolimus) second line only (never for mild eczema or first line), started with specialist advice; useful on the face and where steroid atrophy is a concern", claims: ["SK-AD-001"] },
      { action: "Frequent flares (2 or 3 a month): once controlled, consider topical corticosteroid on problem areas on 2 consecutive days a week, reviewed within 3 to 6 months; medicated bandages for lichenified limbs", claims: ["SK-AD-001"] },
    ],
    escalation: [
      { action: "Refer urgently (within 2 weeks) if severe and not responding to optimal topical treatment after 1 week or if treatment of infection fails; routinely if uncontrolled, the diagnosis is uncertain, facial eczema fails treatment, or there is major effect on sleep, schooling or mental health", claims: ["SK-AD-001"] },
      { action: "Specialist options: phototherapy, systemic immunosuppressants (ciclosporin, methotrexate, azathioprine), dupilumab and oral Janus kinase inhibitors", claims: ["SK-AD-001","SK-AD-020"] },
    ],
  },
  reasoning: [
    { answer: "The stratum corneum holds water in and keeps irritants, allergens and microbes out." },
    { answer: "An inherited barrier defect and a type 2 immune tendency let water out and antigens in." },
    { answer: "Inflammation causes itch; scratching and cytokines damage the barrier further; colonisation with S. aureus follows." },
    { answer: "An itchy, dry, relapsing rash from infancy: cheeks and extensors in babies, flexures later, with lichenification." },
    { answer: "Seborrhoeic dermatitis (not itchy, nappy area and scalp), scabies (burrows, family itching), contact dermatitis, psoriasis, tinea." },
    { answer: "Eczema herpeticum, widespread bacterial infection, erythroderma and faltering growth." },
    { answer: "Repair the barrier with emollients, switch off inflammation with the weakest steroid that works for the site, and treat infection when present." },
    { answer: "Punched-out erosions mean antivirals now; failure of adequate topical treatment, or facial and sleep-destroying disease, means specialist treatment." },
  ],
  twist: {
    change: "The same boy is brought back two days later: the crusted areas have become clusters of small blisters and uniform round erosions spreading over his face, and he is feverish and miserable.",
    consequence: "This is no longer a staphylococcal flare. Eczema herpeticum needs same-day hospital assessment and systemic aciclovir; an antibiotic alone would miss it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the itch-scratch cycle in atopic eczema.",
      prompt: "Start from the barrier.",
      keyPoints: ["Barrier defect increases water loss and antigen entry", "Type 2 inflammation causes itch", "Scratching damages the barrier and releases more cytokines", "Inflammation itself suppresses barrier proteins"],
      model: "A weak barrier loses water and admits irritants and allergens. The resulting type 2 inflammation stimulates itch nerves. Scratching physically injures the epidermis and releases more inflammatory signals, and the cytokines reduce filaggrin further, so each turn of the cycle makes the next more likely.",
      rule: "Leak, inflame, itch, scratch, leak.",
    },
    q2: {
      kind: "recognition",
      stem: "A child with eczema has a sudden painful flare with clustered vesicles and monomorphic punched-out erosions, fever and lethargy.",
      prompt: "What is the diagnosis and what must happen today?",
      keyPoints: ["Monomorphic punched-out erosions", "Systemically unwell", "Herpes simplex on eczema", "Same-day systemic aciclovir"],
      model: "Eczema herpeticum. Same-day hospital assessment and systemic aciclovir, with eye review if lesions are near the eye.",
      answerLabel: "Eczema herpeticum",
      rule: "Punched-out erosions: aciclovir today.",
    },
    q3: {
      kind: "management",
      stem: "A 4-year-old has a mild flare of eczema on her cheeks. She uses emollients regularly.",
      lead: "Which topical treatment is most appropriate for the face?",
      options: [
        { text: "Hydrocortisone 1% for a short course", why: "Correct. Mild potency is used on the face, where skin is thin." },
        { text: "Clobetasol propionate", why: "Very potent; high risk of atrophy on a child's face.", errorType: "threshold" },
        { text: "Betamethasone valerate 0.1% for a month", why: "Potent steroid for a prolonged course is inappropriate for a mild facial flare.", errorType: "threshold" },
        { text: "Topical fusidic acid alone", why: "There is no sign of infection, and it does not treat inflammation.", errorType: "application" },
        { text: "Stop emollients until the flare settles", why: "Emollients are continued throughout.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Match potency to severity and site: mild on the face and neck, short courses, emollients always.",
      rule: "Thin skin, mild steroid.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 6-week-old baby has greasy yellow scales on the scalp and a red rash in the nappy area and skin folds. She feeds well and does not seem bothered by it.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Infantile seborrhoeic dermatitis", why: "Correct. Early onset, scalp and flexures including the nappy area, little itch." },
        { text: "Atopic eczema", why: "Usually starts a little later, is very itchy and spares the nappy area.", errorType: "discrimination" },
        { text: "Scabies", why: "Intensely itchy with burrows and affected contacts.", errorType: "discrimination" },
        { text: "Eczema herpeticum", why: "Vesicles, erosions and an unwell child.", errorType: "reading" },
        { text: "Psoriasis", why: "Well-demarcated plaques; much less common at this age.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A content baby with cradle cap and nappy-area involvement has seborrhoeic dermatitis; atopic eczema itches and spares the napkin area.",
      rule: "Itchy and nappy spared: atopic.",
    },
    q5: {
      kind: "management",
      stem: "A 9-year-old's flexural eczema has suddenly worsened with weeping and honey-coloured crusts over both arms. He is afebrile and well.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Oral flucloxacillin and continue emollient and topical steroid", why: "Correct. Widespread staphylococcal infection needs an oral antibiotic, and the eczema still needs treating." },
        { text: "Stop the topical steroid until the infection clears", why: "Stopping anti-inflammatory treatment prolongs the flare.", errorType: "application" },
        { text: "Oral aciclovir", why: "No vesicles or punched-out erosions to suggest herpes.", errorType: "discrimination" },
        { text: "Long-term topical antibiotic as maintenance", why: "Encourages resistance.", errorType: "knowledge" },
        { text: "Oral prednisolone", why: "Not a treatment for infected eczema.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Treat the infection and the eczema together; use new pots of emollient to avoid re-contamination.",
      rule: "Golden crust: treat staph, keep the steroid.",
    },
  },
  levels: {
    "Inherited barrier weakness and atopic tendency": { beginner: "Inherited weak skin barrier and allergy tendency" },
    "Leaky epidermal barrier and water loss": { beginner: "Skin leaks water and dries out" },
    "Irritants, allergens and microbes penetrate": { beginner: "Irritants and germs get in" },
    "Type 2 (Th2) inflammation in the skin": { beginner: "The immune system overreacts in the skin" },
    "Intense itch and scratching": { beginner: "Itching and scratching" },
    "Dry, red, poorly defined patches; lichenification": { beginner: "Red dry patches that thicken over time" },
    "Raised IgE and eosinophils (not needed for diagnosis)": { beginner: "Allergy markers in the blood" },
    "Staphylococcus aureus infection": { beginner: "Skin infection with yellow crusts" },
    "Eczema herpeticum": { beginner: "Cold sore virus spreading over eczema" },
  },
  enquiry: {
    opening: "Many children with eczema go on to develop food allergy, asthma and hay fever, in roughly that order. Does the skin start it?",
    questions: [
      {
        question: "Does a leaky skin barrier in infancy cause food allergy, and can protecting the skin prevent it?",
        status: "debated",
        answer: {
          beginner: "One idea is that food proteins getting in through broken skin teach the immune system to treat them as a threat, while eating the food early teaches tolerance. Whether moisturising babies from birth prevents eczema or allergy is not proven.",
          student: "The dual allergen exposure hypothesis proposes that cutaneous exposure through inflamed skin sensitises, whereas early oral exposure induces tolerance. It fits the association between early severe eczema and food allergy. Trials of daily emollient from birth to prevent eczema have not shown a consistent benefit.",
          advanced: "The 'atopic march' describes a population pattern; individual trajectories vary and many children with eczema never develop asthma. Shared genetic risk could produce the sequence without the skin being causal. Prevention by barrier enhancement remains unproven and may depend on which emollient, when and in whom.",
        },
        discriminate: "If the skin route is causal, effective early control of eczema should lower later food sensitisation independently of what the infant eats.",
        limits: "Association data dominate; no trial names or figures are given here.",
        claims: ["SK-AD-010"],
      },
    ],
  },
  sources: [S.cg57, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-AD-010", text: "Stratum corneum structure and filaggrin; barrier defect and transepidermal water loss; type 2 inflammation and the itch-scratch cycle; distribution by age and appearance in different skin tones; IgE and atopy; S. aureus colonisation and infection; eczema herpeticum; differential diagnosis; the atopic march and dual allergen exposure hypothesis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-AD-001", text: "CG57 (children under 12): diagnose atopic eczema from itchy skin plus 3 or more criteria (flexural dermatitis now or previously, dry skin in 12 months, asthma or allergic rhinitis or family atopy under 4, onset under 2). Stepped care: emollients always; mild, moderate or potent topical corticosteroid matched to severity, mild on face and neck; topical calcineurin inhibitors second line from age 2 with specialist advice; bandages; phototherapy and systemic therapy for severe disease under specialist care. Most children with mild eczema need no allergy tests. Eczema herpeticum: immediate systemic aciclovir and same-day specialist referral. Consider topical corticosteroid on 2 consecutive days a week for frequent flares. Urgent referral if severe and unresponsive after 1 week.", source: "nice-cg57", locator: "Recommendations 1.1.1.2, 1.4.1.2, 1.4.1.5, table 2, 1.5.1.4, 1.5.1.11, 1.5.1.13, 1.5.1.17, 1.5.1.19, 1.5.1.21 to 1.5.1.24, 1.5.1.40, 1.5.1.41, 1.5.1.43, 1.7.1.1 to 1.7.1.3", review: "unreviewed" },
    { id: "SK-AD-020", text: "Adult management (no NICE guideline for adults; CKS not yet read); antibiotic choice for infected eczema (NG190); dupilumab and Janus kinase inhibitors (technology appraisals); patch testing. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
