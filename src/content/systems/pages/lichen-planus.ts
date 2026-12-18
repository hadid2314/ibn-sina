import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lichen planus. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against guidance.
 */
export const lichenPlanus: TopicPage = {
  slug: "lichen-planus",
  vignette: {
    text:
      "A 48-year-old woman has had an intensely itchy rash for six weeks. There are small, shiny, flat-topped, violet-coloured bumps on the inner surfaces of both wrists and around her ankles, some with fine white lines across their surface. A row of new bumps has appeared along a scratch on her forearm. Inside her cheeks there is a painless, lace-like white pattern. She started no new medicines before the rash began.",
    question: "What links the skin bumps, the line of lesions along the scratch and the white pattern in the mouth?",
    reveal:
      "Lichen planus. T lymphocytes attack the bottom layer of the epidermis and of the lining of the mouth. In the skin this gives the itchy, purple, polygonal, flat-topped papules, with white Wickham striae on the surface; in the mouth it gives a lacy white network. New lesions arising in injured skin are the Koebner phenomenon. Treat the skin with a potent topical corticosteroid and emollients, review her medicines for a drug cause, and explain that the skin rash usually settles within a year or two, often leaving brown marks, while mouth disease tends to last longer.",
  },
  summary: {
    beginner:
      "Lichen planus is an itchy rash in which the immune system mistakenly attacks the skin and the lining of the mouth. It causes small, flat, shiny, purplish bumps, typically on the wrists and ankles, and white lacy streaks inside the cheeks. It is not an infection and cannot be caught. Steroid creams ease it, and the skin rash usually clears over months, though it can leave darker patches.",
    student:
      "A T-cell mediated inflammatory disorder of skin, mucous membranes, hair and nails, usually in adults aged 30 to 60. Skin: pruritic, purple, polygonal, planar (flat-topped) papules and plaques on the flexor wrists, forearms, ankles and lower back, with Wickham striae and the Koebner phenomenon; lesions heal with post-inflammatory hyperpigmentation. Mouth: reticular white striae on the buccal mucosa (often asymptomatic) or painful erosive disease. Also genital lesions, nail thinning, longitudinal ridging and pterygium, and scarring alopecia (lichen planopilaris). Lichenoid drug eruptions (for example with thiazides, beta-blockers, ACE inhibitors, antimalarials, gold and non-steroidal anti-inflammatory drugs) look similar; an association with hepatitis C is described. Diagnosis is clinical, confirmed by biopsy when in doubt. Treatment: potent topical corticosteroids; oral corticosteroids or other systemic treatment for extensive disease; topical corticosteroid preparations for symptomatic oral disease. Erosive mucosal disease carries a small risk of squamous cell carcinoma and needs follow-up.",
    advanced:
      "Histology shows an interface (lichenoid) dermatitis: a band-like lymphocytic infiltrate hugging the dermo-epidermal junction, liquefactive degeneration of basal keratinocytes with apoptotic colloid (Civatte) bodies, saw-tooth rete ridges, hypergranulosis (the correlate of Wickham striae) and pigment incontinence into the dermis (the cause of lasting hyperpigmentation). The target antigen is unknown; cytotoxic CD8 T cells are thought to respond to altered self peptides on basal keratinocytes, perhaps unmasked by drugs, viruses or contact allergens such as dental amalgam. The simple 'self-limiting rash' model fails for mucosal, nail and follicular disease, which are chronic and scar.",
  },
  normal: {
    beginner: "The bottom layer of the skin makes new skin cells and anchors the outer skin to the layer beneath. The immune system normally leaves these cells alone.",
    student:
      "Basal keratinocytes are the epidermal stem cell compartment and attach to the basement membrane by hemidesmosomes. Melanocytes in the basal layer transfer pigment to keratinocytes. Immune tolerance prevents T cells from attacking these cells.",
    advanced: "Hair follicle bulge stem cells and the nail matrix are immune-privileged sites; loss of that privilege allows permanent destruction of follicles and matrix.",
  },
  keyPoints: [
    "The Ps: pruritic, purple, polygonal, planar papules and plaques.",
    "Flexor wrists, ankles, lower back; Wickham striae; Koebner phenomenon.",
    "Always look in the mouth: lacy white striae on the buccal mucosa.",
    "Review medicines for a lichenoid drug eruption.",
    "Potent topical corticosteroid first; erosive mucosal disease needs follow-up for malignancy.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Unknown antigen; drugs, hepatitis C or contact allergens in some",
      uncertain: true,
      why: {
        beginner: "Something, usually never identified and occasionally a medicine or infection, makes skin cells look foreign to the immune system.",
        student: "Most cases are idiopathic. Lichenoid eruptions follow certain drugs, and associations with hepatitis C infection and with amalgam fillings (adjacent oral lesions) are described.",
      },
      claims: ["SK-LP-010"],
    },
    {
      id: "tcell",
      kind: "process",
      label: "Cytotoxic T cells gather at the dermo-epidermal junction",
      from: [{ id: "trigger", verb: "activates", type: "causes" }],
      why: {
        beginner: "Immune cells line up just beneath the outer skin.",
        student: "Activated CD8 T cells, supported by CD4 cells and interferon-driven signals, form a dense band-like infiltrate along the junction.",
      },
      claims: ["SK-LP-010"],
    },
    {
      id: "basal",
      kind: "process",
      label: "Basal keratinocyte apoptosis (interface dermatitis)",
      from: [{ id: "tcell", verb: "kill basal cells, giving", type: "causes" }],
      predict: "The basal layer is damaged, pigment spills into the dermis and the epidermis above reacts by thickening. What colour and surface will the lesion have?",
      why: {
        beginner: "The immune cells kill cells in the bottom layer of the skin; the layers above thicken in response and pigment leaks deeper.",
        student: "Basal cell death produces Civatte bodies and a saw-tooth junction; the epidermis responds with hyperkeratosis and hypergranulosis; melanin falls into the dermis.",
      },
      claims: ["SK-LP-010"],
    },
    {
      id: "papules",
      kind: "sign",
      label: "Purple, polygonal, flat-topped papules with Wickham striae",
      from: [{ id: "basal", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "The inflamed, thickened patches look violet, flat and shiny, with fine white lines on top.",
        student: "Dermal inflammation and pigment give the violaceous colour; focal thickening of the granular layer gives Wickham striae. Trauma induces new lesions (Koebner phenomenon).",
      },
      claims: ["SK-LP-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Intense itch",
      from: [{ id: "tcell", verb: "release mediators causing", type: "causes" }],
      why: "Cytokines from the infiltrate stimulate cutaneous itch fibres. Patients tend to rub rather than scratch, so excoriations are fewer than the itch would suggest.",
      claims: ["SK-LP-010"],
    },
    {
      id: "oral",
      kind: "sign",
      label: "Mucosal disease: white lacy striae or painful erosions",
      from: [{ id: "basal", verb: "in mucosa appears as", type: "causes" }],
      why: {
        beginner: "The same attack on the lining of the mouth or genitals gives a white lace pattern, or raw sore areas.",
        student: "Reticular disease is usually symptomless; atrophic and erosive forms are painful and affect eating. Vulval, vaginal and penile disease occur and can scar.",
      },
      claims: ["SK-LP-010"],
    },
    {
      id: "histology",
      kind: "lab",
      label: "Biopsy: band-like lymphocytes, saw-tooth rete ridges, Civatte bodies",
      from: [{ id: "basal", verb: "is confirmed by", type: "reveals" }],
      why: "Punch biopsy shows the lichenoid tissue reaction. Many eosinophils or parakeratosis favour a drug cause; direct immunofluorescence helps to exclude lupus and blistering disease.",
      claims: ["SK-LP-010"],
    },
    {
      id: "pigment",
      kind: "complication",
      label: "Post-inflammatory hyperpigmentation",
      from: [{ id: "basal", verb: "drops pigment into the dermis, leaving", type: "causes" }],
      why: "Melanin taken up by dermal macrophages clears slowly, so brown or grey marks persist for months after the papules flatten, most noticeably in darker skin.",
      claims: ["SK-LP-010"],
    },
    {
      id: "scar",
      kind: "complication",
      label: "Scarring alopecia, nail loss, mucosal scarring and cancer risk",
      from: [{ id: "tcell", verb: "at follicles, nail matrix and mucosa cause", type: "risk" }],
      why: {
        beginner: "When the attack hits hair roots or nail roots, they can be lost for good; long-standing raw mouth or genital disease slightly raises cancer risk.",
        student: "Lichen planopilaris destroys follicular stem cells; matrix disease causes ridging, thinning and pterygium; chronic erosive oral and genital disease has a small risk of squamous cell carcinoma.",
      },
      claims: ["SK-LP-010"],
    },
  ],
  mindMap: [
    { label: "Skin", items: ["Flexor wrists and forearms", "Ankles and shins", "Lower back", "Wickham striae", "Koebner phenomenon", "Hypertrophic plaques on shins"] },
    { label: "Other sites", items: ["Buccal mucosa", "Tongue and gums", "Vulva, vagina, penis", "Nails", "Scalp (lichen planopilaris)"] },
    { label: "Triggers", items: ["Idiopathic", "Thiazides", "Beta-blockers", "ACE inhibitors", "Antimalarials", "NSAIDs", "Hepatitis C"] },
    { label: "Treatment", items: ["Potent topical corticosteroid", "Emollients", "Oral corticosteroid", "Topical corticosteroid for mouth", "Analgesic mouthwash", "Phototherapy or systemic agents"] },
    { label: "Differentials", items: ["Lichenoid drug eruption", "Psoriasis", "Eczema", "Pityriasis rosea", "Secondary syphilis", "Oral candidiasis", "Leukoplakia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Very itchy rash on wrists, ankles or lower back", node: "itch", presents: ["pruritus", "skin-rash-acute-and-chronic"] },
      { text: "Sore mouth, worse with spicy or acidic food, or no mouth symptoms at all", node: "oral" },
      { text: "Vulval soreness, itch or painful intercourse", node: "oral", presents: ["vulval-itching-lesion", "painful-sexual-intercourse"] },
      { text: "Patchy hair loss or thinning, ridged nails", node: "scar", presents: ["hair-loss", "nail-abnormalities"] },
    ],
    signs: [
      { text: "Shiny, violaceous, polygonal, flat-topped papules with fine white surface lines", node: "papules", presents: ["skin-lesion"] },
      { text: "Lesions in a line along a scratch or scar", node: "papules" },
      { text: "Lacy white network on the buccal mucosa; erosions or desquamative gingivitis in severe disease", node: "oral" },
      { text: "Brown or grey macules where lesions have healed", node: "pigment" },
      { text: "Nail thinning, longitudinal ridging, pterygium; scarring alopecia with perifollicular redness and scale", node: "scar" },
    ],
    labs: [
      { text: "Skin or mucosal biopsy showing interface dermatitis", node: "histology" },
      { text: "Hepatitis C serology where risk factors or widespread or erosive disease are present", node: "trigger" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of skin, mouth, genitals, nails and scalp, with a full medicines history",
        shows: {
          beginner: "The look of the rash and the mouth usually gives the diagnosis. A list of medicines may reveal a cause.",
          student: "Typical morphology and distribution with oral striae are diagnostic. Ask about drugs started in the preceding months.",
        },
        node: "papules",
        claims: ["SK-LP-020"],
      },
    ],
    confirmatory: [
      { test: "Punch biopsy of a skin lesion for histology", shows: "The lichenoid tissue reaction, when the appearance is atypical or systemic treatment is planned.", node: "histology", claims: ["SK-LP-020"] },
      { test: "Hepatitis C serology and liver function tests in selected patients", shows: "An associated infection in people with risk factors or extensive disease.", node: "trigger", claims: ["SK-LP-020"] },
    ],
    definitive: [
      { test: "Biopsy of any persistent erosion, ulcer, thickened white plaque or lump in oral or genital disease", shows: "Excludes dysplasia or squamous cell carcinoma; immunofluorescence separates lichen planus from pemphigoid, pemphigus and lupus.", node: "scar", claims: ["SK-LP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the condition (not infectious, usually self-limiting in skin), review medicines and stop or substitute a suspected drug where safe", claims: ["SK-LP-020"] },
      { action: "Suspected oral or genital cancer (persistent ulcer, lump or indurated area): urgent suspected cancer referral", claims: ["SK-LP-020"] },
    ],
    firstLine: [
      { action: "Potent or very potent topical corticosteroid to skin lesions, with emollients; a sedating antihistamine at night may help sleep", claims: ["SK-LP-020"] },
      { action: "Oral disease: no treatment if symptomless; if sore, a topical corticosteroid preparation for the mouth, an analgesic mouthwash such as benzydamine, good oral hygiene and dental review", claims: ["SK-LP-020"] },
    ],
    definitive: [
      { action: "Extensive or severe skin disease: a short course of oral corticosteroid; hypertrophic plaques may respond to a very potent topical corticosteroid under occlusion or intralesional corticosteroid", claims: ["SK-LP-020"] },
      { action: "Genital disease: a very potent topical corticosteroid with specialist follow-up", claims: ["SK-LP-020"] },
    ],
    escalation: [
      { action: "Refer to dermatology for diagnostic doubt, widespread or resistant disease, scalp or nail involvement (to limit scarring) and erosive mucosal disease; options include phototherapy, retinoids and immunosuppressants", claims: ["SK-LP-020"] },
      { action: "Long-term review of erosive oral and genital disease, with advice to report any new ulcer or lump and to stop smoking", claims: ["SK-LP-020"] },
    ],
  },
  reasoning: [
    { answer: "Basal keratinocytes renew and anchor the epidermis, and immune tolerance protects them." },
    { answer: "T cells attack basal keratinocytes of skin, mucosa, hair follicles and nail matrix; the trigger is usually unknown." },
    { answer: "Basal cell death with a reactive, thickened epidermis gives itchy papules, pigment drop-out, mucosal erosions and scarring of hair and nails." },
    { answer: "Itchy, purple, polygonal, flat-topped papules on wrists and ankles with white lacy lines in the mouth." },
    { answer: "Lichenoid drug eruption, psoriasis, eczema, pityriasis rosea, secondary syphilis, discoid lupus; in the mouth, candidiasis and leukoplakia." },
    { answer: "A persistent ulcer, lump or indurated patch in oral or genital disease may be squamous cell carcinoma; scalp and nail disease scar permanently." },
    { answer: "Suppress the T-cell inflammation with potent topical corticosteroids, remove any drug trigger and escalate to systemic treatment for extensive disease." },
    { answer: "Site (mucosa, scalp, nails), extent, a culprit drug, hepatitis C and features suggesting malignancy change treatment and referral." },
  ],
  twist: {
    change: "The same rash appears in a 70-year-old man three months after bendroflumethiazide was started; it is more widespread, involves sun-exposed skin, and there are no mouth lesions.",
    consequence: "A lichenoid drug eruption is more likely than idiopathic lichen planus. The key step is to stop or substitute the suspected drug; the rash then resolves, though it may take weeks to months.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why lichen planus lesions are purple, have white lines on their surface and leave brown marks when they heal.",
      prompt: "Relate each feature to what is happening at the dermo-epidermal junction.",
      keyPoints: ["Band of T cells at the junction kills basal keratinocytes", "Dermal inflammation and dropped pigment give the violet colour", "Thickened granular layer gives Wickham striae", "Melanin in dermal macrophages gives lasting hyperpigmentation"],
      model: "T cells aligned along the dermo-epidermal junction destroy basal keratinocytes. Inflammation in the upper dermis seen through a thickened epidermis, together with melanin that has dropped into the dermis, produces the violaceous colour. Focal thickening of the granular layer scatters light as white Wickham striae. The dermal melanin clears slowly, leaving brown marks.",
      rule: "Interface damage explains colour, striae and stain.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old man is found at a dental check to have a symmetrical, lace-like white pattern on both buccal mucosae. It cannot be wiped off and causes no symptoms.",
      prompt: "What is the likely diagnosis, and where else should you look?",
      keyPoints: ["Bilateral reticular white striae", "Cannot be scraped off (unlike candidiasis)", "Often asymptomatic", "Examine wrists, ankles, nails, scalp and genitals"],
      model: "Reticular oral lichen planus. Candidal plaques wipe off and leukoplakia is usually a single patch. Look for skin, nail, scalp and genital involvement; symptomless disease needs no treatment but should be monitored.",
      answerLabel: "Oral lichen planus",
      rule: "Lacy, bilateral, fixed: lichen planus.",
    },
    q3: {
      kind: "management",
      stem: "A 40-year-old woman has itchy violaceous flat-topped papules limited to her wrists and ankles. She takes no medicines.",
      lead: "Which is the most appropriate initial treatment?",
      options: [
        { text: "Potent topical corticosteroid", why: "Correct. First-line for localised cutaneous disease." },
        { text: "Topical clotrimazole", why: "An antifungal; this is not tinea.", errorType: "discrimination" },
        { text: "Oral ciclosporin", why: "Reserved for severe resistant disease under specialist care.", errorType: "sequencing" },
        { text: "Oral flucloxacillin", why: "No bacterial infection.", errorType: "knowledge" },
        { text: "Emollient alone", why: "Helpful but does not control the inflammation or itch.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Localised lichen planus is treated with a potent topical corticosteroid; systemic treatment is for extensive disease.",
      rule: "Localised skin disease: potent topical steroid.",
    },
    q4: {
      kind: "discrimination",
      stem: "Which finding most strongly supports lichen planus rather than plaque psoriasis?",
      lead: "Choose one.",
      options: [
        { text: "Violaceous flat-topped papules on the flexor wrists with lacy white buccal striae", why: "Correct. Colour, flexor distribution and oral involvement are characteristic." },
        { text: "Well-demarcated plaques with silvery scale on the extensor elbows", why: "Typical of psoriasis.", errorType: "discrimination" },
        { text: "Nail pitting and onycholysis", why: "Psoriatic nail changes; lichen planus gives ridging and pterygium.", errorType: "knowledge" },
        { text: "Lesions arising at sites of trauma", why: "The Koebner phenomenon occurs in both.", errorType: "discrimination" },
        { text: "Scalp scaling without hair loss", why: "Suggests psoriasis or seborrhoeic dermatitis; lichen planopilaris scars.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The Koebner phenomenon does not discriminate; colour, morphology, flexor sites and oral striae do.",
      rule: "Purple flexors and a lacy mouth.",
    },
    q5: {
      kind: "investigation",
      stem: "A 62-year-old woman with long-standing erosive oral lichen planus has a new, firm, non-healing ulcer on the side of her tongue for four weeks.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral for biopsy", why: "Correct. Squamous cell carcinoma must be excluded." },
        { text: "Increase the topical corticosteroid and review in three months", why: "Delays diagnosis of possible cancer.", errorType: "application" },
        { text: "Nystatin suspension", why: "A firm persistent ulcer is not candidiasis.", errorType: "discrimination" },
        { text: "Hepatitis C serology only", why: "May be relevant to lichen planus but does not address the ulcer.", errorType: "sequencing" },
        { text: "Reassure that ulcers are expected in erosive disease", why: "A new, firm, non-healing ulcer is a red flag.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Erosive mucosal lichen planus carries a small malignant risk; a persistent indurated ulcer needs urgent biopsy.",
      rule: "New firm ulcer in erosive disease: biopsy.",
      safetyCritical: true,
    },
  },
  levels: {
    "Unknown antigen; drugs, hepatitis C or contact allergens in some": { beginner: "An unknown trigger, sometimes a medicine" },
    "Cytotoxic T cells gather at the dermo-epidermal junction": { beginner: "Immune cells line up under the outer skin" },
    "Basal keratinocyte apoptosis (interface dermatitis)": { beginner: "The bottom skin layer is attacked" },
    "Purple, polygonal, flat-topped papules with Wickham striae": { beginner: "Flat, shiny, purple bumps with white lines" },
    "Intense itch": { beginner: "Strong itching" },
    "Mucosal disease: white lacy striae or painful erosions": { beginner: "White lace pattern or sore patches in the mouth" },
    "Biopsy: band-like lymphocytes, saw-tooth rete ridges, Civatte bodies": { beginner: "A skin sample shows the attack" },
    "Post-inflammatory hyperpigmentation": { beginner: "Brown marks left behind" },
    "Scarring alopecia, nail loss, mucosal scarring and cancer risk": { beginner: "Permanent hair or nail loss; small cancer risk" },
  },
  enquiry: {
    opening: "We can describe exactly what the T cells do in lichen planus, but not what they are looking for.",
    questions: [
      {
        question: "What antigen are the T cells targeting on basal keratinocytes?",
        status: "unknown",
        answer: {
          beginner: "It is not known. The immune cells behave as if skin cells were infected or foreign, but no single cause has been found.",
          student: "The infiltrate and pattern of cell death resemble a response to virally infected or altered cells. Drugs, hepatitis C and contact allergens can provoke the same reaction, suggesting several triggers converge on one tissue response, but no specific autoantigen has been established.",
          advanced: "Candidate explanations include recognition of self peptides altered by drugs or metals, cross-reactivity with viral antigens, and a primary keratinocyte stress response that recruits T cells through interferon signalling. The benefit reported with drugs that block interferon signalling pathways supports a central role for that pathway without identifying the initiating antigen.",
        },
        discriminate: "Finding the same T-cell receptor specificities across unrelated patients would favour a shared antigen; diverse specificities would favour a common tissue response to many triggers.",
        limits: "The association with hepatitis C varies markedly between populations, and most patients have no identifiable trigger.",
        claims: ["SK-LP-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-LP-010", text: "Basal keratinocyte function; T-cell mediated interface dermatitis with Civatte bodies, saw-tooth rete ridges, hypergranulosis and pigment incontinence; clinical features of cutaneous, oral, genital, nail and follicular lichen planus; Wickham striae and Koebner phenomenon; lichenoid drug eruptions and the described association with hepatitis C; post-inflammatory hyperpigmentation, scarring and the small malignant risk of erosive mucosal disease; uncertainty about the target antigen. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-LP-020", text: "Clinical diagnosis with examination of all sites and a medicines history; punch biopsy when atypical or before systemic treatment; hepatitis C serology in selected patients; biopsy and urgent referral for persistent mucosal ulcers or lumps; stopping a suspected drug; potent or very potent topical corticosteroids and emollients for skin; topical corticosteroid preparations and analgesic mouthwash for symptomatic oral disease; short oral corticosteroid courses for extensive disease; specialist treatment of genital, scalp, nail and resistant disease; long-term review of erosive mucosal disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
