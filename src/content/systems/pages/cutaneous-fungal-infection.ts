import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cutaneous fungal infection (dermatophytes, Candida, Malassezia). Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against guidance.
 */
export const cutaneousFungalInfection: TopicPage = {
  slug: "cutaneous-fungal-infection",
  vignette: {
    text:
      "A 30-year-old man who trains at a gym has an itchy, red, ring-shaped patch on his forearm that has slowly enlarged over four weeks. The edge is raised and scaly and the centre looks almost normal. A steroid cream from a friend made it less itchy at first, but the patch then grew and its edge became less distinct. He also has peeling, soggy skin between his toes.",
    question: "Why does the patch grow as a ring with a clear centre, and why did the steroid cream make things worse?",
    reveal:
      "Ringworm (tinea corporis), a dermatophyte infection. The fungus lives in the dead keratin of the outer skin and grows outwards; inflammation is most active at the advancing edge while the centre, where the fungus has been cleared, heals. A topical corticosteroid dampens the local immune response, so itch eases but the fungus spreads and the typical appearance is lost (tinea incognito). Confirm with skin scrapings if in doubt, stop the steroid, treat with a topical antifungal such as terbinafine, and treat the athlete's foot that is the likely source.",
  },
  summary: {
    beginner:
      "Fungi can live on the skin, hair and nails. Ringworm fungi feed on keratin, the tough protein of the outer skin, and cause itchy, scaly, ring-shaped patches, athlete's foot, scalp patches with hair loss in children, and thick crumbly nails. Yeasts cause sore red rashes in skin folds and pale or brown scaly patches on the trunk. Most are treated with antifungal creams; scalp and nail infections need tablets.",
    student:
      "Three groups cause superficial infection. Dermatophytes (Trichophyton, Microsporum, Epidermophyton) digest keratin and cause tinea, named by site: corporis (annular scaly plaque with central clearing), cruris, pedis, manuum, capitis (scaly alopecia in children; a boggy inflammatory mass is a kerion) and unguium (onychomycosis). Candida albicans causes intertrigo with satellite pustules, in warm moist folds and with diabetes, antibiotics or immunosuppression. Malassezia causes pityriasis versicolor: hypo- or hyperpigmented, finely scaly macules on the trunk. Confirm with skin scrapings, hair pluckings or nail clippings for microscopy and culture where treatment will be systemic or the diagnosis is unclear. Localised skin infection: topical terbinafine or an imidazole. Tinea capitis and most nail infection: oral antifungal (terbinafine, or griseofulvin for some scalp infections) after mycological confirmation.",
    advanced:
      "Dermatophytes stay within the stratum corneum because they need keratin and are inhibited by serum factors and cell-mediated immunity; anthropophilic species provoke little inflammation and become chronic, whereas zoophilic species provoke brisk inflammation (including kerion) and may clear spontaneously. Topical agents fail in hair and nail because drug cannot reach fungus inside the hair shaft or under the nail plate. Hypopigmentation in pityriasis versicolor is attributed to Malassezia metabolites that impair melanocyte function, and colour may take months to return after cure.",
  },
  normal: {
    beginner: "The outer skin is a dry, constantly shedding layer of dead cells full of keratin. Dryness, shedding and the immune system stop fungi from settling.",
    student:
      "Desquamation, low surface moisture, fatty acids in sebum, commensal bacteria and T-cell immunity limit fungal colonisation. Malassezia and Candida are normal commensals of skin and mucosa.",
    advanced: "Keratinocytes recognise fungal cell-wall components through pattern-recognition receptors and drive a Th17 response that is central to mucocutaneous antifungal defence.",
  },
  keyPoints: [
    "Annular scaly plaque with an active edge and central clearing: tinea corporis.",
    "A child with a scaly patch of hair loss has tinea capitis until proven otherwise; it needs oral treatment.",
    "Confirm nail infection by mycology before oral treatment.",
    "Flexural rash with satellite lesions: Candida.",
    "A steroid cream on a fungal rash produces tinea incognito.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Fungal exposure plus warmth, moisture, occlusion or reduced immunity",
      why: {
        beginner: "Fungi are caught from people, pets, soil or changing-room floors, and thrive on warm, damp skin.",
        student: "Spread is by direct contact or fomites. Occlusive footwear, sweating, obesity, diabetes, corticosteroids, antibiotics and immunosuppression favour infection.",
      },
      claims: ["SK-CFI-010"],
    },
    {
      id: "adhere",
      kind: "process",
      label: "Fungus colonises and digests keratin in the stratum corneum",
      from: [{ id: "exposure", verb: "allows", type: "causes" }],
      why: {
        beginner: "The fungus sticks to the dead outer layer and feeds on its keratin.",
        student: "Dermatophyte spores adhere, germinate and secrete keratinases; hyphae extend through the stratum corneum, hair and nail but not into living tissue.",
      },
      claims: ["SK-CFI-010"],
    },
    {
      id: "spread",
      kind: "process",
      label: "Centrifugal growth with host response at the edge",
      from: [{ id: "adhere", verb: "is followed by", type: "causes" }],
      predict: "The fungus grows outwards and the immune system clears it behind the front. What shape will the lesion take?",
      why: {
        beginner: "The fungus spreads outwards like a ripple while the body clears it from the middle.",
        student: "Fungal antigens trigger cell-mediated inflammation and faster epidermal turnover, which sheds fungus centrally; the active margin advances into uninfected keratin.",
      },
      claims: ["SK-CFI-010"],
    },
    {
      id: "ring",
      kind: "sign",
      label: "Annular scaly plaque with raised edge and central clearing",
      from: [{ id: "spread", verb: "is seen as", type: "causes" }],
      why: "The classic ringworm lesion. In the toe webs the same process gives maceration and fissuring; in the groin, a scaly edge that spares the scrotum.",
      claims: ["SK-CFI-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch",
      from: [{ id: "spread", verb: "is felt as", type: "causes" }],
      why: "Inflammatory mediators at the active margin stimulate itch fibres; severity follows the degree of inflammation.",
      claims: ["SK-CFI-010"],
    },
    {
      id: "hairnail",
      kind: "sign",
      label: "Hair and nail invasion: scaly alopecia, thick crumbly nails",
      from: [{ id: "adhere", verb: "can extend into", type: "causes" }],
      why: {
        beginner: "In the scalp the fungus weakens hairs so they snap; in nails it makes them thick, yellow and crumbly.",
        student: "Tinea capitis: scaling, broken hairs and patchy alopecia, mainly in children. Onychomycosis: discoloration, subungual hyperkeratosis and onycholysis, usually starting distally.",
      },
      claims: ["SK-CFI-010"],
    },
    {
      id: "yeast",
      kind: "process",
      label: "Commensal yeast overgrowth (Candida, Malassezia)",
      from: [{ id: "exposure", verb: "also permits", type: "causes" }],
      why: {
        beginner: "Yeasts that normally live harmlessly on us overgrow in sweaty folds or on oily skin.",
        student: "Candida gives a beefy red, macerated flexural rash with satellite papules and pustules. Malassezia gives pityriasis versicolor: finely scaly, hypo- or hyperpigmented macules on the upper trunk.",
      },
      claims: ["SK-CFI-010"],
    },
    {
      id: "mycology",
      kind: "lab",
      label: "Hyphae or yeasts on microscopy; culture identifies the species",
      from: [{ id: "adhere", verb: "is shown by", type: "reveals" }],
      why: "Scrapings from the active edge, plucked hairs or nail clippings are examined in potassium hydroxide and cultured. Some Microsporum species fluoresce green under Wood's light.",
      claims: ["SK-CFI-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Kerion and scarring alopecia, cellulitis, tinea incognito",
      from: [{ id: "spread", verb: "can be complicated by", type: "risk" }],
      why: {
        beginner: "A scalp infection can swell into a boggy lump and leave a bald scar; cracked toe webs let bacteria in; steroid creams let the fungus spread.",
        student: "Kerion is an intense inflammatory response, often to a zoophilic species. Toe-web fissures are a portal of entry for streptococcal cellulitis. Topical corticosteroids suppress inflammation and alter the appearance.",
      },
      claims: ["SK-CFI-010"],
    },
  ],
  mindMap: [
    { label: "Dermatophyte (tinea)", items: ["Corporis (body)", "Cruris (groin)", "Pedis (foot)", "Manuum (hand)", "Capitis (scalp)", "Unguium (nail)"] },
    { label: "Yeasts", items: ["Candidal intertrigo", "Napkin candidiasis", "Chronic paronychia", "Pityriasis versicolor"] },
    { label: "Risk factors", items: ["Moisture and occlusion", "Diabetes", "Immunosuppression", "Topical or systemic corticosteroids", "Antibiotics", "Contact sports, pets"] },
    { label: "Tests", items: ["Skin scrapings", "Hair pluckings", "Nail clippings", "Microscopy and culture", "Wood's light"] },
    { label: "Treatment", items: ["Topical terbinafine", "Topical imidazole", "Oral terbinafine", "Griseofulvin", "Itraconazole", "Ketoconazole shampoo"] },
    { label: "Differentials", items: ["Discoid eczema", "Psoriasis", "Pityriasis rosea", "Granuloma annulare", "Alopecia areata", "Vitiligo"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy, slowly enlarging ring-shaped patch", node: "itch", presents: ["pruritus", "skin-rash-acute-and-chronic"] },
      { text: "Itching, peeling and cracking between the toes", node: "ring" },
      { text: "A child with a scaly patch of hair loss", node: "hairnail", presents: ["hair-loss"] },
      { text: "Thickened, discoloured, crumbling toenails", node: "hairnail", presents: ["nail-abnormalities"] },
      { text: "Sore red rash under the breasts or in the groin", node: "yeast" },
    ],
    signs: [
      { text: "Annular plaque with a raised, scaly, advancing edge and central clearing", node: "ring", presents: ["skin-lesion"] },
      { text: "Flexural erythema with satellite papules and pustules (Candida)", node: "yeast" },
      { text: "Pale or brown, finely scaly macules on the upper trunk, more obvious after sun exposure (pityriasis versicolor)", node: "yeast" },
      { text: "Boggy, tender, pustular scalp swelling with regional lymph nodes (kerion)", node: "complications", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Fungal hyphae on potassium hydroxide microscopy of scrapings", node: "mycology" },
      { text: "Culture or molecular testing identifies the species", node: "mycology" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination, including feet, groin, nails and scalp",
        shows: {
          beginner: "The appearance is often enough, and looking at the feet and nails may find where it came from.",
          student: "Typical localised tinea corporis, pedis or cruris, candidal intertrigo and pityriasis versicolor can be diagnosed and treated clinically.",
        },
        node: "ring",
        claims: ["SK-CFI-001", "SK-CFI-020"],
      },
    ],
    confirmatory: [
      {
        test: "Skin scrapings from the active edge, plucked hairs or nail clippings for microscopy and culture",
        shows: "Confirms fungal infection and species. Send before oral treatment, for scalp and nail disease, and when the diagnosis is uncertain or treatment has failed.",
        node: "mycology",
        claims: ["SK-CFI-001", "SK-CFI-020"],
      },
    ],
    definitive: [
      { test: "Wood's light examination; skin biopsy with fungal stains if atypical", shows: "Green fluorescence in some Microsporum scalp infections; yellow fluorescence may be seen in pityriasis versicolor. Biopsy is rarely needed.", node: "mycology", claims: ["SK-CFI-020"] },
      { test: "Glucose or HbA1c and consideration of immune status in recurrent or extensive candidal or dermatophyte infection", shows: "Underlying diabetes or immunosuppression.", node: "exposure", claims: ["SK-CFI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop any topical corticosteroid being used alone on the rash; give hygiene advice (dry skin folds and toe webs, do not share towels, treat household contacts and check pets if relevant)", claims: ["SK-CFI-001", "SK-CFI-020"] },
      { action: "Suspected tinea capitis or kerion in a child: send samples and start oral antifungal treatment without waiting for culture; a kerion is not an abscess and should not be incised", claims: ["SK-CFI-020"] },
    ],
    firstLine: [
      { action: "Localised tinea of body, groin or foot: topical terbinafine or an imidazole (clotrimazole, miconazole), continued beyond clinical clearance", claims: ["SK-CFI-001", "SK-CFI-020"] },
      { action: "Candidal intertrigo: topical imidazole and measures to keep the area dry; pityriasis versicolor: ketoconazole shampoo used as a body wash, or a topical imidazole", claims: ["SK-CFI-020"] },
    ],
    definitive: [
      { action: "Tinea capitis: oral terbinafine or griseofulvin chosen by likely species, with an antifungal shampoo to reduce spread", claims: ["SK-CFI-020"] },
      { action: "Onychomycosis: treat only if symptomatic or at risk, after positive mycology; oral terbinafine for months, with amorolfine nail lacquer an option for limited distal disease", claims: ["SK-CFI-020"] },
    ],
    escalation: [
      { action: "Extensive, recurrent or treatment-resistant skin infection: confirm by mycology and use an oral antifungal (terbinafine or itraconazole), checking interactions and liver function where indicated", claims: ["SK-CFI-001", "SK-CFI-020"] },
      { action: "Refer to dermatology for kerion, diagnostic doubt, immunosuppressed patients or failure of oral treatment", claims: ["SK-CFI-001", "SK-CFI-020"] },
    ],
  },
  reasoning: [
    { answer: "Dry, shedding keratin, sebum, commensals and T-cell immunity keep fungi in check on healthy skin." },
    { answer: "Dermatophytes digest keratin in skin, hair and nail; commensal yeasts overgrow when moisture or immunity changes." },
    { answer: "Outward growth with host inflammation at the margin gives itchy scaly rings; hair breaks, nails thicken, and fissures admit bacteria." },
    { answer: "Annular scaly plaques, macerated toe webs, scaly childhood alopecia, dystrophic nails, flexural rash with satellites or scaly trunk macules." },
    { answer: "Discoid eczema, psoriasis, pityriasis rosea, granuloma annulare, alopecia areata, seborrhoeic dermatitis, vitiligo, erythrasma." },
    { answer: "Kerion, widespread or atypical infection in an immunosuppressed person, and cellulitis arising from toe-web infection need prompt action." },
    { answer: "Topical antifungals reach fungus in skin; fungus inside hair shafts and under nails needs oral treatment after mycological proof." },
    { answer: "Scalp or nail site, extent, failure of topical treatment, immune status and drug interactions decide between topical and oral therapy." },
  ],
  twist: {
    change: "The scaly annular patch is on the scalp of a 6-year-old, with broken hairs and a bald area.",
    consequence: "This is tinea capitis. Topical treatment alone will fail because the fungus is inside the hair shaft: send hair and scale for mycology and treat with an oral antifungal, plus an antifungal shampoo to limit spread.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why ringworm forms an expanding ring with a clear centre.",
      prompt: "Think about where the fungus is growing and where the host has cleared it.",
      keyPoints: ["Dermatophyte lives in stratum corneum keratin", "Grows outwards into fresh keratin", "Cell-mediated inflammation and faster shedding clear the centre", "Active scaly edge is where fungus and inflammation are"],
      model: "The dermatophyte digests keratin and extends outwards through the stratum corneum. The host response speeds epidermal turnover and clears fungus from the older central area, which heals, while the advancing margin remains inflamed and scaly. Scrapings are therefore taken from the edge.",
      rule: "The fungus is at the edge: scrape there.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with poorly controlled diabetes has a sore, shiny red rash beneath both breasts with small red spots and pustules scattered just beyond its edge.",
      prompt: "What is the diagnosis and which feature gives it away?",
      keyPoints: ["Warm moist skin fold", "Diabetes as a risk factor", "Beefy red macerated rash", "Satellite lesions"],
      model: "Candidal intertrigo. Satellite papules and pustules beyond the main rash in a skin fold are characteristic; treat with a topical imidazole, keep the area dry and improve glycaemic control.",
      answerLabel: "Candidal intertrigo",
      rule: "Flexure plus satellites: Candida.",
    },
    q3: {
      kind: "management",
      stem: "A 7-year-old boy has a scaly patch of hair loss with broken hairs. Mycology samples have been sent.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Oral antifungal such as terbinafine or griseofulvin", why: "Correct. Fungus within the hair shaft is not reached by topical treatment." },
        { text: "Topical clotrimazole cream alone", why: "Does not penetrate the hair follicle and shaft.", errorType: "mechanism" },
        { text: "Potent topical corticosteroid", why: "Treats alopecia areata, and would worsen fungal infection.", errorType: "discrimination" },
        { text: "Oral flucloxacillin", why: "This is fungal, not bacterial.", errorType: "knowledge" },
        { text: "Reassure and review in six months", why: "Untreated infection spreads and can scar.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Tinea capitis always needs systemic treatment; antifungal shampoo is an adjunct to reduce transmission.",
      rule: "Scalp ringworm needs tablets.",
    },
    q4: {
      kind: "investigation",
      stem: "A 60-year-old man asks for tablets for thick, yellow, crumbling great toenails that catch on his socks.",
      lead: "What should be done before starting an oral antifungal?",
      options: [
        { text: "Send nail clippings for microscopy and culture", why: "Correct. Dystrophic nails have several causes and treatment is long." },
        { text: "Start oral terbinafine on appearance alone", why: "Psoriasis and trauma look similar; confirm first.", errorType: "sequencing" },
        { text: "X-ray of the toe", why: "Does not diagnose fungal infection.", errorType: "knowledge" },
        { text: "Skin prick testing", why: "Tests immediate allergy.", errorType: "guessing" },
        { text: "Wood's light of the nail", why: "Not a reliable test for nail infection.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Mycological confirmation precedes months of systemic treatment for onychomycosis.",
      rule: "Prove it before months of tablets.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old returns from a beach holiday with pale, slightly scaly patches across his upper back and chest that did not tan. They do not itch much.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Pityriasis versicolor", why: "Correct. Malassezia overgrowth gives scaly hypopigmented macules on the trunk, noticed after tanning." },
        { text: "Vitiligo", why: "Completely depigmented, sharply defined and not scaly.", errorType: "discrimination" },
        { text: "Tinea corporis", why: "Annular with a raised active edge and central clearing.", errorType: "discrimination" },
        { text: "Pityriasis rosea", why: "Herald patch then oval pink lesions along skin lines.", errorType: "reading" },
        { text: "Guttate psoriasis", why: "Red, raindrop papules with thicker scale after a sore throat.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Fine scale, trunk distribution and failure to tan point to pityriasis versicolor; pigment recovers slowly after treatment.",
      rule: "Scaly pale trunk patches after sun: versicolor.",
    },
  },
  levels: {
    "Fungal exposure plus warmth, moisture, occlusion or reduced immunity": { beginner: "Fungus meets warm, damp skin" },
    "Fungus colonises and digests keratin in the stratum corneum": { beginner: "The fungus feeds on the dead outer skin" },
    "Centrifugal growth with host response at the edge": { beginner: "It spreads outwards and heals in the middle" },
    "Annular scaly plaque with raised edge and central clearing": { beginner: "A scaly ring with a clear centre" },
    "Itch": { beginner: "Itching" },
    "Hair and nail invasion: scaly alopecia, thick crumbly nails": { beginner: "Broken hairs and thick crumbly nails" },
    "Commensal yeast overgrowth (Candida, Malassezia)": { beginner: "Normal skin yeasts overgrow" },
    "Hyphae or yeasts on microscopy; culture identifies the species": { beginner: "Fungus seen under the microscope" },
    "Kerion and scarring alopecia, cellulitis, tinea incognito": { beginner: "Boggy scalp lump, scarring or bacterial infection" },
  },
  enquiry: {
    opening: "The same fungus can sit quietly on one person's feet for years and cause a fierce reaction in another.",
    questions: [
      {
        question: "Why do some dermatophyte infections become chronic and barely inflamed while others are intensely inflamed and clear on their own?",
        status: "emerging",
        answer: {
          beginner: "Fungi that have adapted to humans have learned not to provoke us, so they linger. Fungi from animals are strangers to our skin and set off a strong reaction that often gets rid of them.",
          student: "Anthropophilic species (for example Trichophyton rubrum) elicit weak inflammation and persist; zoophilic species elicit strong cell-mediated responses, sometimes a kerion, and may resolve. Host factors such as atopy and impaired cell-mediated immunity also favour chronic infection.",
          advanced: "Proposed mechanisms include fungal cell-wall components that dampen keratinocyte and T-cell responses and a skew away from effective Th1 and Th17 immunity in chronic infection. How much is fungal adaptation and how much host susceptibility is not settled.",
        },
        discriminate: "Comparing immune responses in the same individuals to human-adapted and animal-adapted species would separate fungal from host effects.",
        limits: "Most evidence comes from laboratory models and small clinical studies; antifungal resistance is adding a further variable.",
        claims: ["SK-CFI-010"],
      },
    ],
  },
  sources: [S.cksTineaBody, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-CFI-010", text: "Skin defences against fungi; dermatophyte keratin digestion and confinement to stratum corneum, hair and nail; centrifugal spread and annular morphology; site-based forms of tinea; candidal intertrigo and pityriasis versicolor; kerion, tinea incognito and toe-web infection as a portal for cellulitis; principles of mycology and Wood's light; anthropophilic versus zoophilic inflammation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-CFI-001", text: "Tinea corporis and cruris are dermatophyte infections (mainly Trichophyton rubrum); groin infection usually spreads from hands, feet or nails. Risk factors: heat, humidity, tight clothing, obesity, hyperhidrosis. Diagnose clinically: itchy annular patches with an active scaly edge and clearer centre; the edge may be lost in moist flexures. Send skin samples for microscopy and culture if severe or extensive in adults or the diagnosis is uncertain. Mild disease: topical terbinafine or an imidazole, with a short course of mild topical corticosteroid if markedly inflamed. Severe or extensive disease in adults: oral terbinafine first line (itraconazole or griseofulvin as alternatives), guided by mycology. Treat coexisting nail, foot or hand infection. If treatment fails, check adherence, reinfection and tinea incognito from steroid misuse, sample and consider oral treatment. Refer for severe disease or failed topical treatment in children, diagnostic doubt, failure or frequent recurrence, or immunocompromise.", source: "nice-cks-fungal-skin-infection-body-groin", locator: "CKS Fungal skin infection - body and groin: Summary", review: "unreviewed" },
    { id: "SK-CFI-020", text: "Wood's light and biopsy; glucose testing; tinea capitis and kerion management; candidal intertrigo and pityriasis versicolor; onychomycosis treatment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
