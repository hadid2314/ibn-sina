import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Folliculitis and hidradenitis suppurativa. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against UK guidance.
 */
export const folliculitisAndHidradenitisSuppurativa: TopicPage = {
  slug: "folliculitis-and-hidradenitis-suppurativa",
  vignette: {
    text:
      "A 26-year-old woman attends with another painful boil in her right armpit. Over four years she has had repeated deep, tender lumps in both armpits and the groin that discharge pus and take weeks to settle. Several courses of flucloxacillin and two incision and drainage procedures have not stopped them coming back. She smokes and her body mass index is raised. Examination shows a tender red nodule, paired blackheads and rope-like scars with a draining opening.",
    question: "Why do ordinary courses of antibiotics for boils keep failing?",
    reveal:
      "Hidradenitis suppurativa. This is not a simple infection: hair follicles in the skin folds block and burst deep in the skin, setting off long-lasting inflammation that tunnels and scars. Recurrence at the same flexural sites, paired comedones, sinus tracts and scarring separate it from ordinary boils and from folliculitis, which is a superficial infection of the follicle opening. Treatment is long term: stopping smoking, weight loss, antiseptic washes, topical clindamycin or a prolonged oral tetracycline, and dermatology referral for more severe disease.",
  },
  summary: {
    beginner:
      "Both conditions start in hair follicles, the tiny pits that hairs grow from. Folliculitis is a shallow infection of the follicle opening: small itchy or sore pus spots around hairs that usually clear with simple care. Hidradenitis suppurativa is a long-term condition where follicles in the armpits and groin block and burst deep down, causing painful lumps that keep returning, leak pus and leave scars. It is not caused by poor hygiene and is not catching.",
    student:
      "Folliculitis is inflammation of the hair follicle, most often superficial infection with Staphylococcus aureus, giving follicular pustules on hair-bearing skin (beard, scalp, thighs, buttocks). Other causes: Pseudomonas (hot tubs), Malassezia yeast (itchy monomorphic truncal papules), and non-infective irritation from shaving or occlusion. Deeper infection gives a furuncle (boil) or carbuncle. Hidradenitis suppurativa (HS) is a chronic, relapsing inflammatory disease of the follicle in apocrine gland-bearing flexures (axillae, groin, perineum, under the breasts): follicular occlusion and rupture lead to painful nodules, abscesses, sinus tracts and scarring. It starts after puberty, is commoner in women, and is associated with smoking, obesity and family history. Diagnosis is clinical. HS is treated as an inflammatory disease: lifestyle measures, antiseptic washes, topical clindamycin, prolonged oral tetracyclines, then clindamycin with rifampicin, biologics such as adalimumab, and surgery.",
    advanced:
      "HS is now regarded as primarily a disorder of follicular occlusion with a dysregulated innate immune response; bacteria are secondary colonisers and cultures are often sterile or mixed, which is why short antibiotic courses and repeated incision fail. Antibiotics that help probably do so partly through anti-inflammatory effects. Severity is commonly described by Hurley stage (I isolated abscesses, II recurrent abscesses with sinus tracts and scarring, III diffuse interconnected tracts). Associations include metabolic syndrome, inflammatory bowel disease, acne conglobata and pilonidal sinus; long-standing disease rarely develops squamous cell carcinoma.",
  },
  normal: {
    beginner: "Each hair grows out of a tiny pit in the skin called a follicle, which has an oil gland attached. In the armpits and groin a special sweat gland also opens into it.",
    student:
      "The pilosebaceous unit comprises the hair follicle, sebaceous gland and arrector pili muscle; in the axillae and anogenital skin, apocrine glands open into the follicle. Keratinocytes lining the follicle are shed up the canal, and resident flora are kept in check by an intact barrier and innate immunity.",
    advanced: "Flexural follicles are exposed to friction, occlusion and moisture, and their outer root sheath is relatively poorly supported, which may explain the sites of HS.",
  },
  keyPoints: [
    "Folliculitis: superficial pustules centred on hairs, usually Staphylococcus aureus; mostly settles with hygiene and antiseptics.",
    "Hot tub exposure suggests Pseudomonas folliculitis, which is self-limiting.",
    "Recurrent boils in the axillae or groin with scars and sinus tracts: hidradenitis suppurativa, not simple infection.",
    "HS is inflammatory: stop smoking, lose weight, and use long courses of anti-inflammatory antibiotics rather than repeated short ones.",
    "HS carries a heavy burden of pain and low mood: ask about it and refer early.",
  ],
  mechanism: [
    {
      id: "occlude",
      kind: "trigger",
      label: "Follicle damage or blockage",
      why: {
        beginner: "Shaving, rubbing, sweat and tight clothes damage or block the opening of the hair pit. Smoking, excess weight and family history raise the risk of the deeper, long-term form.",
        student: "Shaving, friction, occlusion, sweating and topical steroids predispose to folliculitis. Smoking, obesity, female sex, post-pubertal hormones and family history predispose to HS.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Superficial follicle infection (folliculitis)",
      from: [{ id: "occlude", verb: "lets bacteria into the opening, causing", type: "causes" }],
      why: {
        beginner: "Skin bacteria get into the damaged opening and a small pocket of pus forms around the hair.",
        student: "Usually Staphylococcus aureus in the follicular ostium; Pseudomonas aeruginosa after hot tubs; Malassezia on the trunk. Neutrophils collect in the upper follicle.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "pustule",
      kind: "sign",
      label: "Pustules centred on hairs",
      from: [{ id: "infect", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Small red bumps with a yellow head, each with a hair in the middle, that itch or sting.",
        student: "Follicular papules and pustules on hair-bearing skin, itchy or mildly tender, healing without scars when superficial.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "boil",
      kind: "complication",
      label: "Deeper spread: boil or carbuncle",
      from: [{ id: "infect", verb: "can extend down the follicle to form", type: "risk" }],
      why: {
        beginner: "If the infection goes deeper, a hot, painful boil forms; several joined together make a carbuncle.",
        student: "A furuncle is a deep follicular abscess; a carbuncle is a cluster of connected furuncles, seen more often in diabetes and immunosuppression. Recurrence suggests staphylococcal carriage.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "Flexural follicle plugs and ruptures (HS)",
      from: [{ id: "occlude", verb: "in armpit and groin skin leads to", type: "causes" }],
      predict: "The follicle bursts deep in the dermis rather than draining to the surface. What does spilled keratin do there, and will a week of antibiotics fix it?",
      why: {
        beginner: "In the skin folds the blocked hair pit swells and bursts under the skin instead of opening to the surface.",
        student: "Follicular hyperkeratosis plugs the canal; the dilated follicle ruptures, spilling keratin and commensal bacteria into the dermis.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Deep, self-sustaining inflammation",
      from: [{ id: "rupture", verb: "provokes", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The body reacts strongly to the spilled contents, and the reaction does not switch off properly.",
        student: "A vigorous innate immune response (including tumour necrosis factor and interleukin-17 pathways) persists and spreads to neighbouring follicles. Why it fails to resolve is not fully understood.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "nodules",
      kind: "symptom",
      label: "Recurrent painful flexural nodules and abscesses",
      from: [{ id: "inflam", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Deep, very sore lumps come up in the armpits, groin or under the breasts, burst and leak, then return.",
        student: "Tender inflammatory nodules and abscesses in axillae, groin, perineum, buttocks and inframammary folds, flaring often before menstruation, with malodorous discharge.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Swabs: staphylococci in folliculitis, sterile or mixed in HS",
      from: [
        { id: "infect", verb: "grows a pathogen on", type: "reveals" },
        { id: "inflam", verb: "often grows nothing specific on", type: "reveals" },
      ],
      why: {
        beginner: "A swab from a pus spot usually grows a skin germ. A swab from the deep lumps often grows nothing in particular, because infection is not the main problem.",
        student: "Staphylococcus aureus is typical in bacterial folliculitis. HS lesions are often culture-negative or grow mixed commensals and anaerobes, supporting a primarily inflammatory process.",
      },
      claims: ["SK-FHS-010"],
    },
    {
      id: "tracts",
      kind: "complication",
      label: "Sinus tracts, scarring and psychological harm",
      from: [{ id: "inflam", verb: "over years produces", type: "risk" }],
      why: {
        beginner: "Repeated flares tunnel under the skin and heal with thick scars. Pain, smell and embarrassment can badly affect mood, work and relationships.",
        student: "Epithelialised sinus tracts, rope-like scars and contractures; anaemia of chronic disease; depression, anxiety and social isolation; rarely squamous cell carcinoma in long-standing disease.",
      },
      claims: ["SK-FHS-010"],
    },
  ],
  mindMap: [
    { label: "Folliculitis causes", items: ["Staphylococcus aureus", "Pseudomonas (hot tub)", "Malassezia yeast", "Shaving and friction", "Occlusion and topical steroids"] },
    { label: "HS risk factors", items: ["Smoking", "Obesity", "Family history", "Female sex", "Onset after puberty"] },
    { label: "HS sites", items: ["Axillae", "Groin", "Perineum and buttocks", "Under the breasts"] },
    { label: "HS hallmarks", items: ["Recurrent nodules and abscesses", "Paired comedones", "Sinus tracts", "Rope-like scars"] },
    { label: "HS treatment", items: ["Stop smoking, weight loss", "Antiseptic wash", "Topical clindamycin", "Oral tetracycline", "Clindamycin with rifampicin", "Adalimumab", "Surgery"] },
    { label: "Look-alikes", items: ["Boils and carbuncles", "Acne", "Pilonidal sinus", "Perianal Crohn disease", "Infected cyst"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy or sore pus spots around hairs after shaving, sweating or a hot tub", node: "pustule", presents: ["skin-rash-acute-and-chronic", "pruritus"], claims: ["SK-FHS-010"] },
      { text: "Repeated painful lumps in the armpits or groin that discharge and return", node: "nodules", presents: ["subcutaneous-lump", "lump-in-groin"], claims: ["SK-FHS-010"] },
      { text: "Malodorous discharge, embarrassment, low mood", node: "tracts", presents: ["altered-mood"] },
      { text: "Perianal and perineal lumps and discharge", node: "nodules", presents: ["perianal-symptoms"] },
    ],
    signs: [
      { text: "Follicular papules and pustules, each pierced by a hair", node: "pustule", presents: ["skin-lesion"] },
      { text: "A hot, fluctuant, tender boil", node: "boil" },
      { text: "Tender deep nodules, paired (double-headed) comedones, draining sinuses and rope-like scars in flexures", node: "tracts" },
    ],
    labs: [
      { text: "Swab: Staphylococcus aureus in folliculitis; often sterile or mixed flora in HS", node: "swab" },
      { text: "HbA1c or glucose in recurrent boils or HS (diabetes and metabolic risk)", node: "boil" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from the type of lesion, the sites and the history of recurrence",
        shows: {
          beginner: "Shallow pus spots around hairs point to folliculitis. Deep lumps that keep returning in the skin folds with scars point to hidradenitis.",
          student: "Folliculitis: superficial follicular pustules. HS needs typical lesions (nodules, abscesses, sinus tracts, scars) at typical flexural sites with chronicity and recurrence.",
        },
        node: "nodules",
        claims: ["SK-FHS-020"],
      },
    ],
    confirmatory: [
      { test: "Swab of pus for culture when folliculitis is recurrent, widespread or not responding", shows: "Identifies Staphylococcus aureus and its sensitivities, or Pseudomonas; in HS a swab mainly excludes secondary infection.", node: "swab", claims: ["SK-FHS-001", "SK-FHS-020"] },
      { test: "Nasal swab for staphylococcal carriage in recurrent boils; HbA1c", shows: "Carriage that can be decolonised; undiagnosed diabetes.", node: "boil", claims: ["SK-FHS-001", "SK-FHS-020"] },
    ],
    definitive: [
      { test: "Dermatology assessment with severity staging (Hurley stage) and screening for associated conditions", shows: "Extent of tracts and scarring to guide medical and surgical treatment; cardiovascular risk, mood and bowel symptoms. Imaging of tracts is for selected cases.", node: "tracts", claims: ["SK-FHS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Painful fluctuant boil or HS abscess: analgesia, and incision and drainage where it is tense and pointing (relieves pain but does not prevent recurrence in HS)", claims: ["SK-FHS-001", "SK-FHS-020"] },
      { action: "Systemically unwell, spreading cellulitis or facial boil: oral or intravenous anti-staphylococcal antibiotic", claims: ["SK-FHS-001", "SK-FHS-020"] },
    ],
    firstLine: [
      { action: "Folliculitis: remove the cause (rest from shaving, loose clothing, avoid sharing towels and razors), antiseptic wash; topical antibiotic for localised disease; oral flucloxacillin if widespread or deep", claims: ["SK-FHS-020"] },
      { action: "HS, all patients: support to stop smoking and lose weight, loose clothing, antiseptic wash, analgesia, dressings, and ask about mood", claims: ["SK-FHS-020"] },
      { action: "HS, mild: topical clindamycin; more extensive: a prolonged course of an oral tetracycline (lymecycline or doxycycline), reviewed after about three months", claims: ["SK-FHS-020"] },
    ],
    definitive: [
      { action: "HS not controlled: refer to dermatology for oral clindamycin with rifampicin, and other specialist options such as acitretin or dapsone", claims: ["SK-FHS-020"] },
      { action: "Recurrent staphylococcal folliculitis or boils: decolonisation with nasal antibiotic ointment and antiseptic body wash", claims: ["SK-FHS-001", "SK-FHS-020"] },
    ],
    escalation: [
      { action: "Moderate to severe HS not responding to conventional treatment: biologic therapy such as adalimumab under specialist care", claims: ["SK-FHS-020"] },
      { action: "Surgery for persistent tracts and scarred areas: deroofing or wide excision of the affected skin", claims: ["SK-FHS-020"] },
    ],
  },
  reasoning: [
    { answer: "The hair follicle sheds keratin up its canal and, with intact skin and innate immunity, keeps surface bacteria out." },
    { answer: "In folliculitis the follicle opening is infected. In HS a flexural follicle plugs, ruptures deep in the dermis and triggers persistent inflammation." },
    { answer: "Folliculitis can deepen into boils. HS tunnels between follicles, forming sinus tracts and scars, with pain, discharge and psychological harm." },
    { answer: "Folliculitis: itchy or tender pustules around hairs. HS: recurrent painful nodules and abscesses in axillae and groin after puberty." },
    { answer: "Acne, boils and carbuncles, infected epidermoid cyst, pilonidal sinus, perianal Crohn disease, scabies and fungal infection for itchy follicular rashes." },
    { answer: "Fever with spreading cellulitis, a boil on the central face, immunosuppression or diabetes with deep infection, and a non-healing ulcer in old HS scars." },
    { answer: "Folliculitis: remove the cause, antiseptics, and antibiotics by extent. HS: treat as chronic inflammation with lifestyle change, long antibiotic courses, biologics and surgery." },
    { answer: "Recurrence at the same flexural sites with scarring changes the diagnosis from infection to HS, and so changes treatment from short courses to long-term control." },
  ],
  twist: {
    change: "A 30-year-old man has an itchy rash of red papules and pustules over his trunk and buttocks two days after a weekend at a spa hotel. He is well and has no flexural lumps.",
    consequence: "This is hot tub folliculitis from Pseudomonas aeruginosa. It is self-limiting over a week or two, so the answer is reassurance and avoiding the source rather than flucloxacillin, which does not cover Pseudomonas.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hidradenitis suppurativa recurs and scars despite repeated antibiotics and drainage, when a simple boil does not.",
      prompt: "What is the first event, and what keeps the process going?",
      keyPoints: ["Follicular plugging in flexural skin", "Deep rupture spills keratin and bacteria", "Persistent immune-driven inflammation", "Sinus tracts and scarring; bacteria are secondary"],
      model: "A simple boil is an acute staphylococcal abscess of one follicle that resolves once drained. In hidradenitis the follicle is plugged by keratin and ruptures deep in the dermis; the spilled contents drive a persistent innate immune response that spreads to neighbouring follicles and forms epithelialised tunnels and scars. Bacteria are secondary, so short antibiotic courses and drainage ease a flare but leave the disease process untouched.",
      rule: "HS is inflammation of blocked follicles, not an infection to be cleared.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old woman who smokes has had recurrent painful lumps in both axillae and the groin for three years, with paired blackheads and scars.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Typical lesions", "Typical flexural sites", "Recurrent and chronic", "Scarring and comedones"],
      model: "Hidradenitis suppurativa: typical lesions at typical sites with recurrence. The diagnosis is clinical.",
      answerLabel: "Hidradenitis suppurativa",
      rule: "Recurrent flexural boils with scars: HS.",
    },
    q3: {
      kind: "management",
      stem: "A 28-year-old woman has hidradenitis suppurativa with recurrent nodules and a few scars in both axillae. She smokes. Antiseptic washes and topical clindamycin have not controlled it.",
      lead: "Which is the most appropriate next step in primary care?",
      options: [
        { text: "A prolonged course of oral lymecycline or doxycycline, with smoking cessation support", why: "Correct. A long tetracycline course is the usual next step, alongside lifestyle measures." },
        { text: "A one-week course of flucloxacillin for each flare", why: "Short anti-staphylococcal courses treat it as infection and do not control the disease.", errorType: "mechanism" },
        { text: "Potent topical corticosteroid daily to the axillae", why: "Not a treatment for HS and thins flexural skin.", errorType: "knowledge" },
        { text: "Adalimumab", why: "A specialist option for moderate to severe disease after conventional treatment has failed.", errorType: "sequencing" },
        { text: "Wide surgical excision of both axillae", why: "Reserved for persistent tracts and scarring not controlled medically.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Treatment steps up from topical clindamycin to prolonged oral tetracyclines, then specialist combinations, biologics and surgery.",
      rule: "Long course, not short course.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 35-year-old man has itchy red papules and pustules across his trunk, each centred on a hair, three days after using a hotel hot tub. He is well.",
      lead: "Which organism is most likely?",
      options: [
        { text: "Pseudomonas aeruginosa", why: "Correct. Hot tub folliculitis appears within days of exposure and settles without treatment." },
        { text: "Staphylococcus aureus", why: "The commonest cause overall, but the hot tub history and trunk distribution point elsewhere.", errorType: "reading" },
        { text: "Streptococcus pyogenes", why: "Causes impetigo and cellulitis rather than folliculitis.", errorType: "knowledge" },
        { text: "Malassezia yeast", why: "Causes itchy truncal folliculitis, but more chronic and not linked to hot tubs.", errorType: "discrimination" },
        { text: "Herpes simplex virus", why: "Gives grouped vesicles, not widespread follicular pustules.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Exposure history separates the causes of folliculitis.",
      rule: "Hot tub plus truncal pustules: Pseudomonas.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman has had four armpit abscesses in two years.",
      lead: "Which finding most strongly favours hidradenitis suppurativa over recurrent staphylococcal boils?",
      options: [
        { text: "Sinus tracts and rope-like scars with paired comedones", why: "Correct. Tunnelling, scarring and double-headed comedones are hallmarks of HS." },
        { text: "Staphylococcus aureus grown from a nasal swab", why: "Carriage supports recurrent staphylococcal boils.", errorType: "discrimination" },
        { text: "Rapid and lasting cure after a week of flucloxacillin", why: "A lasting response to a short course suggests simple infection.", errorType: "mechanism" },
        { text: "Fever with each episode", why: "Not specific; HS flares are usually without fever.", errorType: "knowledge" },
        { text: "Lesions on the forearms and shins", why: "HS affects flexural sites.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The diagnosis rests on lesion type, site and chronicity.",
      rule: "Tunnels and scars in flexures mean HS.",
    },
  },
  levels: {
    "Follicle damage or blockage": { beginner: "Hair pits get damaged or blocked" },
    "Superficial follicle infection (folliculitis)": { beginner: "Germs infect the opening of the hair pit" },
    "Pustules centred on hairs": { beginner: "Small pus spots around hairs" },
    "Deeper spread: boil or carbuncle": { beginner: "A deeper infection makes a boil" },
    "Flexural follicle plugs and ruptures (HS)": { beginner: "In skin folds a blocked hair pit bursts under the skin" },
    "Deep, self-sustaining inflammation": { beginner: "Deep inflammation that does not switch off" },
    "Recurrent painful flexural nodules and abscesses": { beginner: "Sore lumps keep returning in armpits and groin" },
    "Swabs: staphylococci in folliculitis, sterile or mixed in HS": { beginner: "Swabs find a germ in one, often nothing in the other" },
    "Sinus tracts, scarring and psychological harm": { beginner: "Tunnels, scars and low mood" },
  },
  enquiry: {
    opening: "Hidradenitis looks like infection and improves on some antibiotics, yet its swabs often grow nothing in particular.",
    questions: [
      {
        question: "If hidradenitis suppurativa is not an infection, why do antibiotics help at all?",
        status: "debated",
        answer: {
          beginner: "Some antibiotics also calm inflammation, not just kill germs. They may also reduce the ordinary skin bacteria that keep irritating the burst hair pits. Which effect matters more is not settled.",
          student: "Tetracyclines, clindamycin and rifampicin have anti-inflammatory and immunomodulatory actions as well as antibacterial ones. Bacteria and biofilm in tracts may also act as an ongoing stimulus to inflammation without being the primary cause. Both explanations probably contribute.",
          advanced: "The response to tumour necrosis factor blockade supports a primarily immune-mediated disease. Against a purely sterile model, altered microbial communities and biofilms are described in established tracts. Whether dysbiosis initiates disease or follows the changed environment of occluded, ruptured follicles is unresolved, and trial evidence for most antibiotic regimens is limited.",
        },
        discriminate: "Comparing an antibiotic with an agent that shares its anti-inflammatory action but has no antibacterial effect would separate the two explanations.",
        limits: "Most antibiotic regimens in HS rest on small or uncontrolled studies, and sampling deep lesions without surface contamination is difficult.",
        claims: ["SK-FHS-010"],
      },
    ],
  },
  sources: [S.cksBoils, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-FHS-010", text: "Anatomy of the pilosebaceous unit; folliculitis as superficial follicular infection or irritation (Staphylococcus aureus, Pseudomonas after hot tubs, Malassezia), progression to furuncle and carbuncle; hidradenitis suppurativa as follicular occlusion and rupture with persistent inflammation in apocrine-bearing flexures, its risk factors, clinical hallmarks, Hurley staging, associations, complications and the debated role of bacteria. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-FHS-001", text: "CKS boils and carbuncles: mostly Staphylococcus aureus (including MRSA and PVL-producing strains). Urgent same-day incision and drainage for all carbuncles and large or fluctuant boils; small boils usually drain after moist heat (3 to 4 times a day). Consider admission for IV antibiotics if systemically unwell, cellulitis, a site where complications are serious (such as the face) or immunocompromise. Antibiotic (flucloxacillin first line; erythromycin or clarithromycin if penicillin-allergic) for cellulitis, fever, facial lesion, severe pain or comorbidity such as diabetes or immunosuppression. Recurrent: swab and treat for 7 days, mention suspected PVL on the form and discuss confirmed PVL with microbiology; swab the nose (and perineum, groin, axillae, umbilicus if extensive) for carriage; decolonise only after the acute infection has resolved; consider family and close contacts.", source: "nice-cks-boils-carbuncles-staphylococcal-carriage", locator: "Summary", review: "unreviewed" },
    { id: "SK-FHS-020", text: "Clinical diagnosis of both conditions; swabs for recurrent or resistant folliculitis and screening for staphylococcal carriage and diabetes; folliculitis managed by removing the cause, antiseptics, topical antibiotic and oral flucloxacillin by extent, with decolonisation for recurrence; hidradenitis managed with smoking cessation, weight loss, antiseptic wash, topical clindamycin, prolonged oral tetracyclines reviewed at about three months, then specialist clindamycin with rifampicin, acitretin or dapsone, adalimumab and surgery; drainage of tense abscesses for symptom relief. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
