import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Herpes simplex virus: oral and genital disease, latency, and the emergencies (encephalitis, keratitis,
 * eczema herpeticum, neonatal infection). Teaching draft, not clinically reviewed. Fast pass:
 * investigation and management are general UK teaching and are not yet checked against UK guidance.
 */
export const herpesSimplexVirus: TopicPage = {
  slug: "herpes-simplex-virus",
  vignette: {
    text:
      "A 24-year-old woman has had three days of fever, aching legs and increasingly painful sores on her vulva. Passing urine stings so much that she has been avoiding it. She has a new partner of six weeks. On examination there are clusters of small blisters and shallow, very tender ulcers on both labia, with tender lymph nodes in both groins.",
    question: "Why is this first episode so severe, and why may milder sores return in the same place months later?",
    reveal:
      "Primary genital herpes. With no existing immunity the virus multiplies freely in the skin, causing widespread painful ulcers and a systemic illness. It then travels up sensory nerves and lies dormant in the sacral ganglia, from where it can reactivate. Swab an ulcer for viral PCR, start oral aciclovir without waiting for the result, give analgesia, check she can pass urine, and arrange a sexual health screen.",
  },
  summary: {
    beginner:
      "Herpes simplex is a very common virus that causes cold sores around the mouth and painful blisters on the genitals. After the first infection it hides in nerves for life and can come back as a smaller crop of blisters in the same place. Most attacks are mild, but the virus can be serious in the eye, the brain, newborn babies and people with eczema or weak immunity.",
    student:
      "Herpes simplex virus (HSV) types 1 and 2 are double-stranded DNA viruses spread by direct contact with mucosa or broken skin. Primary infection may be silent or cause gingivostomatitis or genital herpes (painful vesicles and ulcers, tender nodes, fever, dysuria). The virus then becomes latent in sensory ganglia (trigeminal or sacral) and reactivates as cold sores or recurrent genital herpes, often with a tingling prodrome. Diagnosis is by polymerase chain reaction (PCR) on a lesion swab. Oral aciclovir shortens episodes if started early; intravenous aciclovir is given at once for suspected encephalitis. Other important forms: dendritic corneal ulcer, eczema herpeticum, herpetic whitlow and neonatal herpes.",
    advanced:
      "Either type can infect either site; HSV-1 now causes a large share of first-episode genital herpes, but HSV-2 recurs more often at the genital site. Most transmission happens through asymptomatic shedding, so a 'first episode' may be a first recognised recurrence of infection acquired long before, which matters when counselling couples. Type-specific serology is of limited use in routine practice. Aciclovir acts only on replicating virus and has no effect on the latent genome, so treatment controls but never clears infection.",
  },
  normal: {
    beginner: "Intact skin and the moist lining of the mouth and genitals keep viruses out, and the immune system clears most viruses completely once it has seen them.",
    student:
      "Epithelium is a physical barrier; innate interferon responses and then cytotoxic T cells clear virus-infected epithelial cells. Sensory neurones carry signals from skin to ganglia by axons along which material is transported in both directions.",
    advanced: "Neurones are long-lived, express little MHC class I and are spared cytotoxic killing, which makes ganglia a protected site for a virus able to silence its own genes.",
  },
  keyPoints: [
    "Grouped painful vesicles on a red base that ulcerate and crust: think herpes simplex.",
    "Primary infection is the most severe; recurrences are shorter, localised and often preceded by tingling.",
    "Fever with confusion, seizures or odd behaviour: give intravenous aciclovir immediately for possible encephalitis.",
    "Painful red eye with a branching (dendritic) ulcer on fluorescein: same-day ophthalmology and no topical steroid.",
    "Primary genital herpes late in pregnancy threatens the baby: involve obstetrics urgently.",
  ],
  mechanism: [
    {
      id: "contact",
      kind: "trigger",
      label: "Contact with virus shed from skin or mucosa",
      why: {
        beginner: "The virus passes by kissing, sex or touching a sore. The other person often has no visible sore at the time.",
        student: "Spread is by direct contact with lesions or with asymptomatic shedding from oral or genital mucosa; entry needs mucosa or broken skin.",
      },
      claims: ["INF-HSV-010"],
    },
    {
      id: "replication",
      kind: "process",
      label: "Virus replicates in epithelial cells and destroys them",
      from: [{ id: "contact", verb: "allows entry, then", type: "causes" }],
      why: {
        beginner: "The virus takes over skin cells to copy itself and the cells burst.",
        student: "Lytic replication causes ballooning and death of keratinocytes with multinucleate giant cells; fluid collects within the epidermis.",
      },
      claims: ["INF-HSV-010"],
    },
    {
      id: "vesicles",
      kind: "sign",
      label: "Grouped vesicles that become painful shallow ulcers",
      from: [{ id: "replication", verb: "shows on the surface as", type: "causes" }],
      why: {
        beginner: "Small blisters appear in a cluster, break open into raw sores and then crust and heal.",
        student: "Intraepidermal vesicles on an erythematous base rupture to leave shallow, tender ulcers that heal without scarring; regional nodes are tender.",
      },
      claims: ["INF-HSV-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fever, malaise and severe local pain in primary infection",
      from: [{ id: "replication", verb: "without prior immunity causes", type: "causes" }],
      why: {
        beginner: "The first time, the body has no defence ready, so the virus spreads further and the person feels ill.",
        student: "Primary infection brings viraemia-like systemic symptoms, extensive bilateral lesions, dysuria and sometimes sacral autonomic dysfunction with urinary retention.",
      },
      claims: ["INF-HSV-010"],
    },
    {
      id: "latency",
      kind: "process",
      label: "Virus travels up sensory nerves and lies latent in the ganglion",
      from: [{ id: "replication", verb: "is followed by", type: "causes" }],
      predict: "The sores heal completely and the immune system is intact. Where could the virus persist out of reach?",
      why: {
        beginner: "The virus climbs the nerve from the skin and hides, switched off, in the nerve's cell body.",
        student: "Retrograde axonal transport carries virus to the trigeminal or sacral dorsal root ganglia, where the genome persists as an episome with almost no protein expression.",
      },
      claims: ["INF-HSV-010"],
    },
    {
      id: "reactivation",
      kind: "process",
      label: "Reactivation: virus returns down the nerve to the same skin",
      from: [{ id: "latency", verb: "after a trigger leads to", type: "causes" }],
      why: {
        beginner: "Sunlight, illness, stress, periods or a weakened immune system can wake the virus, which travels back to the same patch of skin.",
        student: "Ultraviolet light, fever, local trauma, menstruation, stress or immunosuppression permit anterograde transport to the dermatome of first infection; memory T cells limit the episode.",
      },
      claims: ["INF-HSV-010"],
    },
    {
      id: "pcr",
      kind: "lab",
      label: "HSV DNA detected by PCR on a lesion swab",
      from: [{ id: "vesicles", verb: "when swabbed gives", type: "reveals" }],
      why: {
        beginner: "A swab from the base of a sore is tested for the virus's genetic material.",
        student: "Nucleic acid amplification from a de-roofed vesicle or ulcer base confirms the diagnosis and gives the type. In encephalitis the test is done on cerebrospinal fluid.",
      },
      claims: ["INF-HSV-020"],
    },
    {
      id: "encephalitis",
      kind: "complication",
      label: "Encephalitis, keratitis and disseminated skin infection",
      from: [
        { id: "reactivation", verb: "in the brain or eye causes", type: "risk" },
        { id: "replication", verb: "on eczematous skin spreads as", type: "risk" },
      ],
      why: {
        beginner: "Rarely the virus inflames the brain, scars the clear window of the eye, or spreads across skin already damaged by eczema.",
        student: "HSV encephalitis favours the temporal lobes (fever, confusion, behaviour change, seizures, dysphasia). Corneal infection gives a dendritic ulcer and can scar. Eczema herpeticum is rapidly spreading punched-out erosions with fever.",
      },
      claims: ["INF-HSV-010"],
    },
    {
      id: "neonatal",
      kind: "complication",
      label: "Neonatal herpes after exposure at birth",
      from: [{ id: "contact", verb: "during vaginal birth can cause", type: "risk" }],
      why: {
        beginner: "A baby born through an infected birth canal has no defences and can become very ill.",
        student: "Risk is highest when the mother has primary genital infection late in pregnancy, before protective antibody has crossed the placenta. Disease may be confined to skin, eye and mouth, or involve the brain or many organs.",
      },
      claims: ["INF-HSV-010"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Gingivostomatitis", "Cold sores (herpes labialis)", "Genital herpes", "Herpetic whitlow", "Keratitis", "Encephalitis and meningitis"] },
    { label: "Reactivation triggers", items: ["Sunlight", "Fever or illness", "Stress", "Menstruation", "Local trauma", "Immunosuppression"] },
    { label: "High-risk groups", items: ["Newborn babies", "Pregnancy (primary infection)", "Atopic eczema", "Immunocompromise"] },
    { label: "Treatment", items: ["Oral aciclovir", "Intravenous aciclovir", "Analgesia and saline bathing", "Suppressive aciclovir", "Topical antiviral for the eye"] },
    { label: "Genital ulcer differentials", items: ["Syphilis (painless chancre)", "Aphthous ulcers", "Behcet disease", "Fixed drug eruption", "Trauma"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painful genital blisters and ulcers, with stinging on passing urine", node: "vesicles", presents: ["urethral-discharge-and-genital-ulcers-warts", "vulval-itching-lesion", "urinary-symptoms"], claims: ["INF-HSV-010"] },
      { text: "Fever, headache and muscle aches in a first episode", node: "systemic", presents: ["fever"] },
      { text: "Tingling or burning before a recurrent crop at the lip or genitals", node: "reactivation" },
      { text: "Child with fever, sore bleeding gums and mouth ulcers who refuses to drink", node: "systemic", presents: ["sore-throat"] },
      { text: "Fever with confusion, altered behaviour or seizures", node: "encephalitis", presents: ["confusion-acute-and-chronic", "fits-seizures"], claims: ["INF-HSV-010"] },
    ],
    signs: [
      { text: "Grouped vesicles on a red base, shallow tender ulcers and crusts", node: "vesicles", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Tender regional lymph nodes", node: "systemic", presents: ["lymphadenopathy"] },
      { text: "Painful red eye with a branching ulcer that stains with fluorescein", node: "encephalitis", presents: ["red-eye", "eye-pain-discomfort"] },
      { text: "Monomorphic punched-out erosions spreading over eczema, with fever", node: "encephalitis" },
    ],
    labs: [
      { text: "HSV DNA on a lesion swab", node: "pcr", claims: ["INF-HSV-020"] },
      { text: "In encephalitis: lymphocytic cerebrospinal fluid with HSV DNA on PCR", node: "pcr", claims: ["INF-HSV-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from the history and the appearance of the lesions",
        shows: {
          beginner: "Clusters of small painful blisters and sores are usually recognisable on sight.",
          student: "Typical cold sores need no test. A first episode of genital ulceration should be confirmed because the diagnosis has lifelong implications.",
        },
        node: "vesicles",
        claims: ["INF-HSV-020"],
      },
      { test: "Viral swab from the base of a lesion for HSV PCR", shows: "Confirms HSV and its type. A negative swab from an old, crusted lesion does not exclude it.", node: "pcr", claims: ["INF-HSV-001", "INF-HSV-020"] },
    ],
    confirmatory: [
      { test: "Full sexual health screen in genital herpes (chlamydia, gonorrhoea, syphilis, HIV)", shows: "Other infections may coexist, and syphilis is the key alternative cause of a genital ulcer.", node: "contact", claims: ["INF-HSV-001", "INF-HSV-020"] },
      { test: "Fluorescein staining and slit-lamp examination for a painful red eye", shows: "A branching dendritic epithelial ulcer.", node: "encephalitis", claims: ["INF-HSV-020"] },
    ],
    definitive: [
      { test: "Lumbar puncture with cerebrospinal fluid HSV PCR, and MRI of the brain, in suspected encephalitis", shows: "Lymphocytes, raised protein and viral DNA; MRI classically shows temporal lobe change. Treatment must not wait for these.", node: "encephalitis", claims: ["INF-HSV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected encephalitis: intravenous aciclovir at once, before lumbar puncture or imaging results", claims: ["INF-HSV-020"] },
      { action: "Suspected eye involvement: same-day ophthalmology review; do not give topical steroid drops", claims: ["INF-HSV-020"] },
      { action: "Eczema herpeticum: same-day hospital assessment and systemic aciclovir", claims: ["INF-HSV-020"] },
    ],
    firstLine: [
      { action: "First-episode genital herpes: oral aciclovir started as early as possible (ideally within 5 days of onset or while new lesions are still forming), without waiting for the swab result", claims: ["INF-HSV-001", "INF-HSV-020"] },
      { action: "Symptom relief: simple analgesia, saline bathing, topical local anaesthetic, passing urine in a warm bath; watch for urinary retention", claims: ["INF-HSV-001", "INF-HSV-020"] },
      { action: "Cold sores: reassurance; most settle untreated. Children with gingivostomatitis need fluids and analgesia, and admission if they cannot drink", claims: ["INF-HSV-020"] },
    ],
    definitive: [
      { action: "Recurrent genital herpes: supportive care alone, short episodic courses started at the prodrome, or daily suppressive aciclovir for frequent or distressing recurrences", claims: ["INF-HSV-001", "INF-HSV-020"] },
      { action: "Counselling: the natural history, asymptomatic shedding, avoiding sex during episodes, condoms and telling partners", claims: ["INF-HSV-001", "INF-HSV-020"] },
    ],
    escalation: [
      { action: "Pregnancy: refer to obstetrics and sexual health. Primary genital herpes in the third trimester, especially within 6 weeks of the expected birth, is managed with aciclovir and a recommendation for caesarean birth", claims: ["INF-HSV-001", "INF-HSV-020"] },
      { action: "Immunocompromise, urinary retention, meningism or a neonate with vesicles or unexplained sepsis: admit for intravenous aciclovir and specialist care", claims: ["INF-HSV-001", "INF-HSV-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin and mucosa keep virus out, and T cells clear infected epithelial cells; neurones are protected from immune attack." },
    { answer: "Virus enters through mucosa, destroys epithelial cells, then ascends sensory nerves and becomes latent in the ganglion." },
    { answer: "Lifelong infection with reactivation in the same dermatome, shedding without symptoms, and rare spread to brain, eye or damaged skin." },
    { answer: "Grouped painful vesicles and ulcers; a severe systemic first episode and shorter recurrences with a tingling prodrome." },
    { answer: "Genital: syphilis, aphthous ulcers, Behcet disease, fixed drug eruption. Mouth: hand, foot and mouth disease, aphthae. Skin: impetigo, shingles." },
    { answer: "Fever with confusion or seizures, a painful red eye, spreading erosions on eczema, a neonate, retention of urine, or primary infection late in pregnancy." },
    { answer: "Aciclovir stops viral DNA replication, so it is given early for primary and severe disease; mild recurrences need only symptom relief." },
    { answer: "Site (brain, eye), host (newborn, pregnant, immunocompromised, eczema) and frequency of recurrence move the plan from reassurance to urgent or suppressive treatment." },
  ],
  twist: {
    change: "She is 35 weeks pregnant when this first episode occurs.",
    consequence: "Her antibodies will not have formed and crossed the placenta before the birth, so the baby is at high risk of neonatal herpes. She needs urgent joint obstetric and sexual health care, aciclovir, and a plan for caesarean birth.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why cold sores return at the same place on the lip for years after the first infection.",
      prompt: "Where is the virus between attacks, and how does it get back?",
      keyPoints: ["Retrograde transport up the sensory nerve", "Latency in the trigeminal ganglion", "Trigger such as sunlight or fever", "Anterograde transport to the same dermatome"],
      model: "After primary infection the virus travels up the sensory axon and becomes latent in the trigeminal ganglion, where neurones are spared by the immune system. A trigger such as ultraviolet light or fever reactivates it, and it travels back down the same nerve to the same patch of skin, where memory immunity keeps the episode short.",
      rule: "Latent in the ganglion, returns down the same nerve.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old man has had two days of fever and headache. Today he is muddled, cannot find words and has had a seizure.",
      prompt: "What is the working diagnosis and the first treatment?",
      keyPoints: ["Fever with altered behaviour or speech", "Seizure", "Temporal lobe involvement", "Intravenous aciclovir without delay"],
      model: "Herpes simplex encephalitis until proven otherwise. Start intravenous aciclovir immediately and then arrange brain imaging and lumbar puncture with HSV PCR.",
      answerLabel: "HSV encephalitis",
      rule: "Fever plus confusion: aciclovir first, tests after.",
    },
    q3: {
      kind: "investigation",
      stem: "A 22-year-old man has a first crop of painful grouped ulcers on the shaft of the penis with tender inguinal nodes.",
      lead: "Which test best confirms the diagnosis?",
      options: [
        { text: "Swab of an ulcer base for HSV PCR", why: "Correct. Detects viral DNA directly and gives the type." },
        { text: "HSV type-specific antibody blood test", why: "Antibody may be absent in early primary infection and does not show what is causing this ulcer.", errorType: "application" },
        { text: "First-void urine for chlamydia and gonorrhoea testing only", why: "Part of the screen, but it does not test the ulcer.", errorType: "reading" },
        { text: "Bacterial culture swab of the ulcer", why: "HSV is a virus and will not grow on bacterial culture.", errorType: "knowledge" },
        { text: "Skin biopsy of the ulcer edge", why: "Invasive and unnecessary when a swab answers the question.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "PCR on a lesion swab is the test of choice; a full sexual health screen including syphilis serology is taken at the same visit.",
      rule: "Swab the sore for PCR.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old contact lens wearer has a painful, watering, photophobic red eye. Fluorescein shows a branching epithelial ulcer.",
      lead: "Which action must be avoided?",
      options: [
        { text: "Starting topical steroid drops", why: "Correct to avoid. Steroid alone lets the virus spread and can cause corneal melt and scarring." },
        { text: "Same-day referral to ophthalmology", why: "This is what should happen.", errorType: "application" },
        { text: "Topical antiviral treatment", why: "This is the treatment for epithelial herpetic keratitis.", errorType: "knowledge" },
        { text: "Stopping contact lens wear", why: "Sensible while the cornea is ulcerated.", errorType: "application" },
        { text: "Checking visual acuity", why: "Part of every red eye assessment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A dendritic ulcer is herpes simplex keratitis. It needs urgent ophthalmology and an antiviral; unsupervised steroid is harmful.",
      rule: "Dendritic ulcer: no steroid.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man has a single genital ulcer for two weeks. It is firm, round and painless, with rubbery non-tender groin nodes.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Primary syphilis", why: "Correct. A solitary painless indurated chancre with painless nodes is typical." },
        { text: "Primary genital herpes", why: "Herpes gives multiple painful shallow ulcers with tender nodes.", errorType: "discrimination" },
        { text: "Recurrent genital herpes", why: "Recurrences are painful, grouped and heal within days.", errorType: "discrimination" },
        { text: "Genital warts", why: "Warts are raised growths, not ulcers.", errorType: "knowledge" },
        { text: "Candidal balanitis", why: "Causes itch, redness and discharge rather than a firm ulcer.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Pain separates the two classic ulcers: herpes is multiple and painful, the syphilitic chancre single and painless. Test for both.",
      rule: "Painful and many: herpes. Painless and single: syphilis.",
    },
  },
  levels: {
    "Contact with virus shed from skin or mucosa": { beginner: "Virus passed on by close contact" },
    "Virus replicates in epithelial cells and destroys them": { beginner: "Virus copies itself and bursts skin cells" },
    "Grouped vesicles that become painful shallow ulcers": { beginner: "Clusters of blisters turn into sores" },
    "Fever, malaise and severe local pain in primary infection": { beginner: "First attack: fever and bad pain" },
    "Virus travels up sensory nerves and lies latent in the ganglion": { beginner: "Virus hides in the nerve" },
    "Reactivation: virus returns down the nerve to the same skin": { beginner: "Virus wakes and comes back to the same spot" },
    "HSV DNA detected by PCR on a lesion swab": { beginner: "Swab test finds the virus" },
    "Encephalitis, keratitis and disseminated skin infection": { beginner: "Rarely affects the brain, eye or wide areas of skin" },
    "Neonatal herpes after exposure at birth": { beginner: "A newborn can catch it at birth" },
  },
  enquiry: {
    opening: "Aciclovir stops an attack within days, yet nobody has ever been cured of herpes simplex by taking it.",
    questions: [
      {
        question: "Why can antiviral treatment control herpes simplex but not clear it?",
        status: "established",
        answer: {
          beginner: "The medicine only works on virus that is busy copying itself. The hidden virus in the nerve is switched off, so the medicine has nothing to act on.",
          student: "Aciclovir is a guanosine analogue activated by viral thymidine kinase; it blocks viral DNA polymerase. Latent virus in the ganglion makes neither enzyme, so it is untouched and can reactivate when treatment stops.",
          advanced: "The latent genome persists as a circular episome with transcription largely limited to latency-associated transcripts. Approaches aimed at the latent reservoir itself, and vaccines to prevent infection or recurrence, remain research questions without an established clinical answer.",
        },
        discriminate: "If a drug did reach latent virus, recurrences would stop after a finite course rather than returning when suppression ends.",
        limits: "Much of the detail of latency comes from animal and cell models; human ganglia can only be studied after death.",
        claims: ["INF-HSV-010"],
      },
    ],
  },
  sources: [S.cksHSVGenital, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-HSV-010", text: "HSV-1 and HSV-2 virology and transmission, lytic replication in epithelium, retrograde transport and latency in sensory ganglia, reactivation triggers, clinical features of primary and recurrent oral and genital disease, encephalitis, keratitis, eczema herpeticum and neonatal herpes, the mechanism of aciclovir, and the differential diagnosis of genital ulcers. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-HSV-001", text: "HSV-1 is the most common cause of oro-labial and genital herpes in the UK; HSV-2 more often causes recurrent genital herpes. Primary HSV-2 infection is mostly asymptomatic; the virus becomes latent in sensory ganglia, and asymptomatic shedding can transmit infection. After a first symptomatic HSV-2 episode, people average 4 to 5 recurrences a year, decreasing over time. Complications include urinary retention, proctitis, autoinoculation, systemic infection and neonatal transmission. Consider a viral swab and STI screen if the person cannot attend sexual health services. Discuss oral antivirals for a first episode, and episodic or suppressive treatment for recurrences; advise on reducing transmission. Refer if severely unwell, diagnosis uncertain, no response, immunocompromised with severe symptoms, breakthrough on suppression, or pregnant (urgent sexual health referral for a suspected first episode).", source: "nice-cks-herpes-simplex-genital", locator: "CKS Herpes simplex - genital: Summary", review: "unreviewed" },
    { id: "INF-HSV-020", text: "Encephalitis investigation and immediate intravenous aciclovir; eye involvement without topical steroid; eczema herpeticum; aciclovir timing within 5 days; symptom relief detail; cold sores and gingivostomatitis care; third-trimester primary infection plan; neonatal disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
