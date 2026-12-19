import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Scarlet fever. Teaching draft, not clinically reviewed. Investigation and management are from
 * general UK teaching and have not been checked against NICE, UKHSA or other UK guidance.
 */
export const scarletFever: TopicPage = {
  slug: "scarlet-fever",
  vignette: {
    text:
      "A five-year-old girl has had a sore throat, fever and tummy ache for two days. Today a fine red rash has spread from her chest to her arms and legs. It feels rough, like sandpaper. Her cheeks are flushed but the skin around her mouth is pale, and her tongue is red with prominent bumps. Two children in her class are off school.",
    question: "What is causing the rash when the infection is in the throat?",
    reveal:
      "Scarlet fever. Group A streptococcus (Streptococcus pyogenes) infecting the throat releases toxins that travel in the blood and inflame the small vessels of the skin. She should have a 10-day course of phenoxymethylpenicillin, stay off school until 24 hours after starting it, and the case is notified to the local health protection team. Antibiotics shorten the illness, cut spread and reduce the risk of complications such as rheumatic fever.",
  },
  summary: {
    beginner:
      "Scarlet fever is a throat infection in children caused by a bacterium that releases a toxin. The toxin produces a fine, rough, red rash and a 'strawberry' tongue. It spreads easily between children. Penicillin treats it quickly, and the full course matters because it helps to prevent rare but serious problems affecting the heart and kidneys.",
    student:
      "Caused by toxin-producing group A streptococcus (GAS), usually with pharyngitis or tonsillitis, mostly in children aged 2 to 8. Incubation is a few days. Features: fever, sore throat, headache, vomiting; then a fine, blanching, sandpaper-like erythematous rash starting on the trunk, flushed cheeks with circumoral pallor, accentuation in skin folds (Pastia lines), a white then red strawberry tongue, and later peeling of the fingers and toes. Diagnosis is clinical; a throat swab supports it. Treat with oral phenoxymethylpenicillin for 10 days (a macrolide if truly penicillin allergic), exclude from nursery or school until 24 hours after starting antibiotics, and notify. Complications: otitis media, quinsy, invasive GAS, acute rheumatic fever and post-streptococcal glomerulonephritis.",
    advanced:
      "The rash is a toxin-mediated, delayed-type reaction to streptococcal pyrogenic exotoxins, which are superantigens encoded on bacteriophages; only strains carrying them, in a host without anti-toxin immunity, give scarlet fever. Immunity is toxin-specific, so second attacks occur. The non-suppurative complications are immunological and follow a latent period; antibiotics given for pharyngitis prevent rheumatic fever but have not been shown to prevent glomerulonephritis.",
  },
  normal: {
    beginner: "The throat's lining and tonsils trap germs, and the immune system usually clears them without the rest of the body being affected.",
    student:
      "Tonsillar lymphoid tissue samples organisms at the pharynx. T cells are normally activated only by the specific antigen presented to them, which keeps cytokine release proportionate.",
    advanced: "Superantigens bypass this by cross-linking MHC class II to the T-cell receptor outside the antigen groove, activating a large fraction of T cells at once.",
  },
  keyPoints: [
    "Sore throat, fever, sandpaper rash, strawberry tongue, flushed cheeks with circumoral pallor.",
    "Toxin-producing group A streptococcus; diagnosis is clinical.",
    "Phenoxymethylpenicillin for 10 days; finish the course.",
    "Off school until 24 hours after starting antibiotics; notifiable disease.",
    "Fever for five days with red eyes, cracked lips and swollen hands: think Kawasaki disease, not scarlet fever.",
    "Watch for invasive infection, rheumatic fever and glomerulonephritis.",
  ],
  mechanism: [
    {
      id: "gas",
      kind: "trigger",
      label: "Group A streptococcus infects the throat",
      why: {
        beginner: "The germ is caught from droplets or close contact, often at nursery or school.",
        student: "Streptococcus pyogenes spreads by respiratory droplets and direct contact; less often the portal is a wound or chickenpox lesion.",
      },
      claims: ["PAED-SF-010"],
    },
    {
      id: "throat",
      kind: "symptom",
      label: "Sore throat, fever and tender neck glands",
      from: [{ id: "gas", verb: "inflames the pharynx and tonsils, causing", type: "causes" }],
      why: {
        beginner: "The throat becomes red and painful, with a high temperature and swollen glands.",
        student: "Exudative tonsillopharyngitis with tender anterior cervical lymphadenopathy; headache, abdominal pain and vomiting are common in children.",
      },
      claims: ["PAED-SF-010"],
    },
    {
      id: "toxin",
      kind: "process",
      label: "Pyrogenic exotoxins enter the blood",
      from: [{ id: "gas", verb: "if the strain carries toxin genes releases", type: "causes" }],
      predict: "The bacteria stay in the throat. How can they cause a rash over the whole body?",
      why: {
        beginner: "Some strains make a toxin that is carried around the body in the blood.",
        student: "Streptococcal pyrogenic exotoxins act as superantigens, driving widespread T-cell activation and cytokine release with dilatation and inflammation of dermal capillaries.",
      },
      claims: ["PAED-SF-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Fine sandpaper rash with circumoral pallor",
      from: [{ id: "toxin", verb: "inflames skin vessels, seen as", type: "causes" }],
      why: {
        beginner: "Tiny red bumps make the skin look sunburnt and feel rough. The cheeks flush but the skin round the mouth stays pale.",
        student: "Blanching punctate erythema from the trunk outwards within a day or two of the sore throat, sparing palms and soles, with linear accentuation in flexures (Pastia lines); harder to see on darker skin, where the texture is the clue. Desquamation follows.",
      },
      claims: ["PAED-SF-010"],
    },
    {
      id: "tongue",
      kind: "sign",
      label: "Strawberry tongue",
      from: [{ id: "toxin", verb: "inflames the papillae, giving", type: "causes" }],
      why: {
        beginner: "The tongue has a white coat with red dots at first, then turns bright red and bumpy.",
        student: "White strawberry tongue with protruding red papillae, then a red, denuded tongue after the coating peels.",
      },
      claims: ["PAED-SF-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Group A streptococcus on throat swab",
      from: [{ id: "gas", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A swab from the throat can grow the germ, but treatment does not wait for it.",
        student: "Culture or rapid antigen test supports a clinical diagnosis; carriage is common, so a positive swab is interpreted with the illness. Antistreptolysin O titre rises later and is used for complications, not acute diagnosis.",
      },
      claims: ["PAED-SF-020"],
    },
    {
      id: "supp",
      kind: "complication",
      label: "Local spread and invasive group A streptococcal infection",
      from: [{ id: "gas", verb: "can spread to cause", type: "risk" }],
      why: {
        beginner: "The germ can spread to the ear or form an abscess beside the tonsil. Rarely it gets into the blood or deep tissues and makes a child very ill.",
        student: "Otitis media, sinusitis, peritonsillar abscess, cervical adenitis; rarely bacteraemia, pneumonia with empyema, necrotising fasciitis and streptococcal toxic shock syndrome.",
      },
      claims: ["PAED-SF-010"],
    },
    {
      id: "immune",
      kind: "complication",
      label: "Rheumatic fever and post-streptococcal glomerulonephritis",
      from: [{ id: "gas", verb: "weeks later may trigger immune-mediated", type: "risk" }],
      why: {
        beginner: "A few weeks later the body's defences can mistakenly attack the heart, joints or kidneys.",
        student: "Molecular mimicry between streptococcal antigens and cardiac tissue causes carditis, arthritis and chorea; immune complex deposition in glomeruli causes haematuria, oedema and hypertension.",
      },
      claims: ["PAED-SF-010"],
    },
  ],
  mindMap: [
    { label: "Features", items: ["Sore throat and fever", "Sandpaper rash", "Circumoral pallor", "Pastia lines", "Strawberry tongue", "Peeling of fingers and toes"] },
    { label: "Differentials", items: ["Kawasaki disease", "Measles", "Rubella", "Parvovirus B19", "Glandular fever", "Drug rash", "Staphylococcal toxin illness"] },
    { label: "Treatment", items: ["Phenoxymethylpenicillin for 10 days", "Macrolide if penicillin allergic", "Paracetamol and fluids", "Exclusion for 24 hours of treatment", "Notification"] },
    { label: "Suppurative complications", items: ["Otitis media", "Peritonsillar abscess", "Cervical adenitis", "Invasive group A streptococcus"] },
    { label: "Immune complications", items: ["Acute rheumatic fever", "Post-streptococcal glomerulonephritis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sore throat with fever, headache and sometimes vomiting or tummy ache", node: "throat", presents: ["sore-throat", "fever"], claims: ["PAED-SF-010"] },
      { text: "Widespread fine red rash that feels rough", node: "rash", presents: ["skin-rash-acute-and-chronic"], claims: ["PAED-SF-010"] },
      { text: "Peeling skin on the fingers and toes a week or two later", node: "rash" },
      { text: "Dark urine or puffy face some weeks afterwards", node: "immune", presents: ["haematuria"] },
    ],
    signs: [
      { text: "Red throat with tonsillar exudate and tender cervical nodes", node: "throat", presents: ["lymphadenopathy"] },
      { text: "Blanching punctate erythema, flushed cheeks with circumoral pallor, Pastia lines", node: "rash" },
      { text: "White then red strawberry tongue", node: "tongue" },
      { text: "A very unwell child, severe localised pain or spreading skin redness: invasive infection", node: "supp", presents: ["the-sick-child"] },
    ],
    labs: [
      { text: "Group A streptococcus on throat swab", node: "swab", claims: ["PAED-SF-020"] },
      { text: "Raised antistreptolysin O titre in the weeks after infection", node: "immune" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from the history, rash, tongue and throat",
        shows: {
          beginner: "The rough rash with a sore throat and red tongue is usually enough to make the diagnosis.",
          student: "Typical features in a child with a contact history are sufficient to start antibiotics without waiting for tests.",
        },
        node: "rash",
        claims: ["PAED-SF-001"],
      },
    ],
    confirmatory: [
      { test: "Throat swab for culture or rapid antigen test", shows: "Group A streptococcus. Not routinely needed; most useful when the diagnosis is uncertain, in an outbreak, or when the public health team requests it.", node: "swab", claims: ["PAED-SF-001", "PAED-SF-020"] },
    ],
    definitive: [
      { test: "If complications are suspected: urine dipstick and blood pressure, renal function, antistreptolysin O titre, ECG and echocardiogram", shows: "Glomerulonephritis (haematuria, proteinuria, hypertension) or rheumatic carditis.", node: "immune", claims: ["PAED-SF-020"] },
      { test: "Blood cultures, full blood count and inflammatory markers in a systemically unwell child", shows: "Invasive group A streptococcal infection or sepsis.", node: "supp", claims: ["PAED-SF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for sepsis or invasive infection; a child who is seriously unwell, has severe pain out of proportion, or is immunocompromised is referred to hospital the same day", claims: ["PAED-SF-001", "PAED-SF-020"] },
    ],
    firstLine: [
      { action: "Oral phenoxymethylpenicillin for 10 days, with advice to complete the course; amoxicillin is an alternative when taste or adherence is a problem", claims: ["PAED-SF-001", "PAED-SF-020"] },
      { action: "Paracetamol or ibuprofen for fever and pain, with fluids", claims: ["PAED-SF-001", "PAED-SF-020"] },
    ],
    definitive: [
      { action: "Notify the local health protection team (scarlet fever is a notifiable disease) and keep the child away from nursery or school until 24 hours after starting antibiotics", claims: ["PAED-SF-001", "PAED-SF-020"] },
      { action: "True penicillin allergy: a macrolide such as clarithromycin", claims: ["PAED-SF-020"] },
      { action: "Safety-net: return if not improving after a few days of antibiotics, or with ear pain, difficulty swallowing, joint pain, dark urine or swelling in the following weeks", claims: ["PAED-SF-001", "PAED-SF-020"] },
    ],
    escalation: [
      { action: "Suspected invasive group A streptococcal infection or toxic shock: hospital admission, intravenous antibiotics and sepsis management, with surgical review for deep soft tissue infection", claims: ["PAED-SF-020"] },
      { action: "Outbreaks in nurseries or schools, especially alongside chickenpox or influenza: public health advice on control measures", claims: ["PAED-SF-020"] },
    ],
  },
  reasoning: [
    { answer: "The pharyngeal mucosa and tonsils contain most throat infections locally, and T cells respond only to specific antigen." },
    { answer: "A toxin-producing strain of group A streptococcus colonises the throat and releases superantigen exotoxins into the blood." },
    { answer: "Widespread skin and mucosal inflammation produces the rash and tongue changes; the organism can spread locally or invade, and weeks later can trigger immune damage to the heart and kidneys." },
    { answer: "A child with sore throat and fever who a day or two later develops a rough red rash, a strawberry tongue and a flushed face with a pale ring round the mouth." },
    { answer: "Kawasaki disease, measles, rubella, parvovirus, glandular fever, drug eruption and staphylococcal toxin-mediated illness." },
    { answer: "Signs of sepsis or toxic shock, severe localised pain, trismus or drooling from a quinsy, prolonged fever suggesting Kawasaki disease, and later haematuria or new murmur." },
    { answer: "Kill the organism to shorten illness, stop spread and prevent rheumatic fever: penicillin for the full course, with exclusion and notification to protect contacts." },
    { answer: "Penicillin allergy changes the antibiotic. Fever persisting beyond five days with conjunctivitis and extremity changes changes the diagnosis. Co-circulating chickenpox raises the risk of invasive disease." },
  ],
  twist: {
    change: "The same child has had a fever for six days despite three days of penicillin. Her eyes are red without discharge, her lips are cracked, and her hands and feet are swollen and red.",
    consequence:
      "This is no longer scarlet fever behaving normally. Persistent fever with these features suggests Kawasaki disease, which needs same-day hospital assessment and treatment to protect the coronary arteries.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a streptococcal infection confined to the throat produces a rash over the whole body.",
      prompt: "Think about what the bacterium releases, not where it is.",
      keyPoints: ["Strain carries pyrogenic exotoxin genes", "Toxin enters the circulation", "Superantigen-driven T-cell activation and cytokine release", "Inflammation of skin capillaries gives the blanching punctate rash"],
      model:
        "Only strains carrying genes for pyrogenic exotoxins cause scarlet fever. The toxin is absorbed into the blood and acts as a superantigen, activating many T cells and releasing cytokines. Small skin vessels dilate and become inflamed, producing the fine, blanching, rough rash and the tongue changes, although the bacteria remain in the throat.",
      rule: "The rash is the toxin, not the bacterium.",
    },
    q2: {
      kind: "recognition",
      stem: "A six-year-old boy has a sore throat and fever, then a rough, pinpoint red rash on his trunk that blanches. His cheeks are red with a pale area around his mouth, and his tongue is coated white with red papillae.",
      prompt: "What is the diagnosis and the treatment?",
      keyPoints: ["Sandpaper rash after pharyngitis", "Circumoral pallor", "Strawberry tongue", "Phenoxymethylpenicillin for 10 days"],
      model: "Scarlet fever. Give phenoxymethylpenicillin for 10 days, exclude from school for the first 24 hours of treatment and notify.",
      answerLabel: "Scarlet fever",
      rule: "Rough rash, strawberry tongue, sore throat: scarlet fever.",
    },
    q3: {
      kind: "management",
      stem: "A four-year-old girl is diagnosed clinically with scarlet fever. She is alert, drinking and has no drug allergies.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Oral phenoxymethylpenicillin for 10 days", why: "Correct. The standard first-line course." },
        { text: "No antibiotics; paracetamol and review", why: "Scarlet fever is treated to reduce spread and complications.", errorType: "knowledge" },
        { text: "Oral phenoxymethylpenicillin for 3 days", why: "Too short; the usual course is 10 days.", errorType: "threshold" },
        { text: "Intravenous ceftriaxone in hospital", why: "For invasive or severe infection, not a well child.", errorType: "application" },
        { text: "Oral aciclovir", why: "An antiviral; this is a bacterial infection.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Group A streptococcus remains sensitive to penicillin, and the full course is advised.",
      rule: "Scarlet fever: penicillin V, 10 days.",
    },
    q4: {
      kind: "management",
      stem: "The mother of a child started on antibiotics for scarlet fever this morning asks when he can go back to school.",
      lead: "What is the best advice?",
      options: [
        { text: "24 hours after starting antibiotics, if he is well enough", why: "Correct. Infectivity falls quickly with treatment." },
        { text: "When the rash has completely gone", why: "The rash and peeling outlast infectivity.", errorType: "mechanism" },
        { text: "After the full 10-day course", why: "Longer than needed; exclusion is for the first day of treatment.", errorType: "threshold" },
        { text: "Tomorrow morning regardless of treatment", why: "Without antibiotics a child remains infectious for much longer.", errorType: "application" },
        { text: "After a negative throat swab", why: "A test of cure is not required.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Exclusion is until 24 hours of appropriate antibiotic treatment has been taken.",
      rule: "Back to school after 24 hours of antibiotics.",
    },
    q5: {
      kind: "discrimination",
      stem: "Three weeks after scarlet fever an eight-year-old boy has cola-coloured urine, puffy eyelids and a raised blood pressure.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Post-streptococcal glomerulonephritis", why: "Correct. Haematuria, oedema and hypertension after a latent period." },
        { text: "Acute rheumatic fever", why: "Causes carditis, migratory arthritis and chorea, not haematuria with oedema.", errorType: "discrimination" },
        { text: "Urinary tract infection", why: "Does not explain oedema and hypertension after a streptococcal illness.", errorType: "reading" },
        { text: "Nephrotic syndrome from minimal change disease", why: "Gives heavy proteinuria and oedema without visible haematuria or hypertension.", errorType: "discrimination" },
        { text: "Penicillin allergy", why: "A drug reaction would not present like this weeks after the course ended.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Immune complexes deposit in the glomeruli one to a few weeks after a streptococcal throat or skin infection; complement C3 is low.",
      rule: "Dark urine weeks after strep: check urine and blood pressure.",
    },
  },
  levels: {
    "Group A streptococcus infects the throat": { beginner: "A strep germ infects the throat" },
    "Sore throat, fever and tender neck glands": { beginner: "Sore throat, fever, swollen glands" },
    "Pyrogenic exotoxins enter the blood": { beginner: "The germ's toxin gets into the blood" },
    "Fine sandpaper rash with circumoral pallor": { beginner: "Rough red rash, pale round the mouth" },
    "Strawberry tongue": { beginner: "Red, bumpy tongue" },
    "Group A streptococcus on throat swab": { beginner: "A throat swab finds the germ" },
    "Local spread and invasive group A streptococcal infection": { beginner: "The germ spreads nearby or deep into the body" },
    "Rheumatic fever and post-streptococcal glomerulonephritis": { beginner: "Later immune damage to heart or kidneys" },
  },
  enquiry: {
    opening: "Scarlet fever was a feared killer of children in the nineteenth century, became mild and uncommon, and then returned in large numbers in England from 2014.",
    questions: [
      {
        question: "Why has scarlet fever come back when the bacterium is still sensitive to penicillin?",
        status: "unknown",
        answer: {
          beginner: "Nobody is sure. The germ has not become resistant to penicillin. It may be that new versions of the germ are spreading, or that fewer children have met it before.",
          student: "Notifications in England rose sharply from 2014 without penicillin resistance. Suggested explanations include the emergence of streptococcal lineages producing more toxin, natural cycles in population immunity, and changes in mixing and co-infection with respiratory viruses. No single explanation is accepted.",
          advanced: "Because toxin genes are carried on mobile genetic elements, the spread of a toxin-rich lineage can change disease incidence without any change in antibiotic susceptibility. Separating that from waning herd immunity to particular toxins and from better ascertainment is difficult with surveillance data alone.",
        },
        discriminate: "If a new lineage were responsible, its share of typed isolates should rise ahead of case numbers; if immunity were responsible, cases should cluster in birth cohorts with little past exposure.",
        limits: "Notification depends on clinical diagnosis and reporting behaviour, both of which change when the disease is in the news.",
        claims: ["PAED-SF-010"],
      },
    ],
  },
  sources: [S.cksScarlet, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-SF-010", text: "Group A streptococcal pharyngitis, pyrogenic exotoxins as superantigens, the clinical features and course of scarlet fever, suppurative and non-suppurative complications, differential diagnosis including Kawasaki disease, and the rise in notifications in England from 2014 with proposed explanations. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-SF-001", text: "Scarlet fever is a notifiable group A streptococcal infection, most common at 2 to 8 years; incubation 2 to 3 days; infectious for 2 to 3 weeks unless treated. Higher risk of invasive disease: age 75 or over, immunosuppression, diabetes, cardiovascular disease, malignancy, skin breakdown, recent chickenpox or influenza, injecting drug use, alcohol dependence, pregnancy, 28 days postpartum and neonates. Complications: otitis media, peritonsillar abscess, sinusitis; rheumatic fever and post-streptococcal glomerulonephritis; invasive infection (pneumonia, meningitis, toxic shock, necrotising fasciitis). Suspect with sore throat, fever, headache and vomiting, then a sandpaper blanching rash on the trunk within 48 hours, strawberry tongue, cervical nodes and circumoral pallor. Throat swabs and bloods are not routinely needed. Admit urgently if severe or at risk; phenoxymethylpenicillin for 10 days first line; notify the health protection team; follow up if not improved after 7 days.", source: "nice-cks-scarlet-fever", locator: "CKS Scarlet fever: Summary", review: "unreviewed" },
    { id: "PAED-SF-020", text: "Tests for suspected complications or systemic illness; amoxicillin and macrolide alternatives; exclusion until 24 hours after antibiotics; specific safety-net symptoms; invasive infection management; outbreak control. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
