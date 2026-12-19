import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Human immunodeficiency virus: seroconversion, CD4 decline, opportunistic infection, testing, treatment
 * and prevention. Teaching draft, not clinically reviewed. Fast pass: investigation and management are
 * general UK teaching and are not yet checked against UK guidance.
 */
export const humanImmunodeficiencyVirusHiv: TopicPage = {
  slug: "human-immunodeficiency-virus-hiv",
  vignette: {
    text:
      "A 34-year-old man sees his GP with ten days of fever, sore throat and tiredness. He has a faint blotchy rash over his chest and back, painful mouth ulcers and enlarged glands in his neck, armpits and groins. A test for glandular fever is negative. He mentions, when asked, that he had sex without a condom with a new male partner four weeks ago.",
    question: "What single test should not be missed, and why does this illness settle by itself even though the infection does not?",
    reveal:
      "Primary HIV infection (seroconversion illness). The virus is multiplying to very high levels before the immune response brings it partly under control, so symptoms resolve while infection persists and slowly destroys CD4 T cells. Offer a combined HIV antigen and antibody test now, a full sexual health screen, and rapid referral to an HIV clinic if positive. He is highly infectious at this stage, so advise on protecting partners.",
  },
  summary: {
    beginner:
      "HIV is a virus that infects and slowly destroys a type of white blood cell that organises the immune system. For years a person may feel well, but without treatment the immune system eventually fails and unusual infections and cancers appear; this late stage is called AIDS. Daily tablets stop the virus multiplying, so people with HIV on treatment can expect a near-normal length of life and cannot pass the virus on through sex when it is undetectable in their blood.",
    student:
      "Human immunodeficiency virus (HIV) is a retrovirus spread by sex, blood and from mother to child. It infects CD4 T helper cells. A seroconversion illness (fever, sore throat, rash, lymphadenopathy, mouth ulcers) occurs a few weeks after infection in many people, followed by years of clinical latency as the CD4 count falls. Below about 200 cells per microlitre, opportunistic infections such as Pneumocystis jirovecii pneumonia (PCP) appear; acquired immunodeficiency syndrome (AIDS) is defined by such illnesses. Diagnosis is with a fourth-generation combined p24 antigen and antibody test. Antiretroviral therapy (ART) is started in everyone regardless of CD4 count, usually two nucleoside reverse transcriptase inhibitors with a third drug such as an integrase inhibitor, and monitored by viral load. Prevention: condoms, treatment as prevention, pre-exposure prophylaxis (PrEP) and post-exposure prophylaxis (PEP) within 72 hours.",
    advanced:
      "CD4 loss is driven less by direct killing than by chronic immune activation and early, largely irreversible depletion of gut-associated lymphoid tissue. Integrated provirus in resting memory CD4 cells forms a reservoir untouched by ART, so stopping treatment leads to rebound. Starting ART at a very low CD4 count can unmask or worsen an opportunistic infection as immunity recovers (immune reconstitution inflammatory syndrome), which affects timing in tuberculosis and cryptococcal meningitis. People on effective ART still carry excess cardiovascular, renal, bone and some cancer risk.",
  },
  normal: {
    beginner: "Helper white cells called CD4 cells act as the immune system's coordinators, telling other cells when and how to fight an infection.",
    student:
      "CD4 T helper cells recognise antigen on MHC class II, then activate macrophages, help B cells make antibody and support cytotoxic T cells. A normal CD4 count is roughly 500 to 1,500 cells per microlitre.",
    advanced: "Most CD4 memory cells reside in mucosal lymphoid tissue, particularly the gut, and express CCR5, the main co-receptor used by transmitted virus.",
  },
  keyPoints: [
    "Glandular fever-like illness with a rash or mouth ulcers after a risk: test for HIV.",
    "Test anyone with an indicator condition: recurrent shingles or candida, unexplained weight loss, lymphadenopathy, tuberculosis, another sexually transmitted infection.",
    "Combined antigen and antibody test; repeat after the window period if the exposure was recent.",
    "Start antiretroviral therapy in everyone; undetectable virus is untransmittable by sex.",
    "Post-exposure prophylaxis must start within 72 hours.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Exposure to HIV by sex, blood or from mother to child",
      why: {
        beginner: "The virus passes through sex without a condom, shared needles, or from a mother to her baby in pregnancy, birth or breast milk.",
        student: "Risk rises with a high viral load in the source, receptive anal sex, genital ulcers and other sexually transmitted infections. It is not spread by ordinary social contact.",
      },
      claims: ["INF-HIV-010"],
    },
    {
      id: "entry",
      kind: "process",
      label: "Virus enters CD4 cells and integrates into their DNA",
      from: [{ id: "exposure", verb: "allows", type: "causes" }],
      why: {
        beginner: "The virus locks on to CD4 cells, gets inside and writes its own instructions into the cell's DNA for good.",
        student: "Envelope gp120 binds CD4 and a co-receptor (CCR5 or CXCR4). Reverse transcriptase copies viral RNA to DNA, integrase inserts it into the host genome and protease matures new virions: each step is a drug target.",
      },
      claims: ["INF-HIV-010"],
    },
    {
      id: "viraemia",
      kind: "process",
      label: "Burst of viral replication with very high viral load",
      from: [{ id: "entry", verb: "within weeks produces", type: "causes" }],
      why: {
        beginner: "For the first few weeks the virus multiplies unchecked and spreads through the body.",
        student: "Virus seeds lymphoid tissue throughout the body. Viral load peaks and the CD4 count dips before cytotoxic T cells bring viraemia down to a set point.",
      },
      claims: ["INF-HIV-010"],
    },
    {
      id: "seroconversion",
      kind: "symptom",
      label: "Seroconversion illness: fever, sore throat, rash, lymphadenopathy",
      from: [{ id: "viraemia", verb: "and the immune response to it cause", type: "causes" }],
      why: {
        beginner: "Many people have an illness like flu or glandular fever, often with a rash, which gets better without treatment.",
        student: "A self-limiting illness in a majority of people, typically 2 to 6 weeks after exposure: fever, pharyngitis, maculopapular rash, mouth or genital ulcers, lymphadenopathy, myalgia, sometimes aseptic meningitis.",
      },
      claims: ["INF-HIV-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "p24 antigen, then HIV antibody, become detectable",
      from: [{ id: "viraemia", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "A blood test looks for a piece of the virus and for the body's antibodies against it. Very early on, the test can still be negative.",
        student: "Fourth-generation tests detect p24 antigen and antibody together, shortening the window period. A negative result soon after exposure is repeated once the window has passed.",
      },
      claims: ["INF-HIV-020"],
    },
    {
      id: "decline",
      kind: "process",
      label: "Chronic immune activation and gradual loss of CD4 cells",
      from: [{ id: "viraemia", verb: "settles to persistent replication, causing", type: "causes" }],
      predict: "The person feels well for years. What is happening to the CD4 count in that time, and what will mark the end of this phase?",
      why: {
        beginner: "The person feels well, but the virus keeps wearing down CD4 cells year after year.",
        student: "Clinical latency lasts years without treatment. Ongoing replication and immune activation deplete CD4 cells; persistent generalised lymphadenopathy may be the only sign.",
      },
      claims: ["INF-HIV-010"],
    },
    {
      id: "counts",
      kind: "lab",
      label: "Falling CD4 count and detectable viral load",
      from: [{ id: "decline", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "One test counts the helper cells left; another measures how much virus is in the blood.",
        student: "The CD4 count shows the degree of immunodeficiency and the risk of particular infections; the viral load shows the activity of infection and the response to therapy.",
      },
      claims: ["INF-HIV-010"],
    },
    {
      id: "oi",
      kind: "complication",
      label: "Opportunistic infections and AIDS-defining cancers",
      from: [{ id: "decline", verb: "below a CD4 count of about 200 allows", type: "risk" }],
      why: {
        beginner: "With too few helper cells, germs that are normally harmless cause serious illness, and some cancers appear.",
        student: "PCP and oesophageal candidiasis below about 200; cerebral toxoplasmosis and cryptococcal meningitis lower still; cytomegalovirus retinitis and Mycobacterium avium complex at the lowest counts. Tuberculosis can occur at any count. Kaposi sarcoma, lymphoma and cervical cancer are AIDS-defining.",
      },
      claims: ["INF-HIV-010"],
    },
    {
      id: "wasting",
      kind: "sign",
      label: "Weight loss, oral candida, recurrent shingles, lymphadenopathy",
      from: [{ id: "decline", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Clues to a weakening immune system: losing weight, thrush in the mouth, shingles and swollen glands.",
        student: "Indicator conditions that should prompt a test include oral candidiasis, oral hairy leukoplakia, severe seborrhoeic dermatitis, recurrent or multidermatomal shingles, unexplained weight loss, chronic diarrhoea, and unexplained low platelets or lymphocytes.",
      },
      claims: ["INF-HIV-010"],
    },
  ],
  mindMap: [
    { label: "Transmission", items: ["Sex without a condom", "Shared injecting equipment", "Mother to child", "Blood products where unscreened", "Needlestick injury"] },
    { label: "Stages", items: ["Seroconversion illness", "Clinical latency", "Symptomatic disease", "AIDS"] },
    { label: "Opportunistic disease", items: ["Pneumocystis pneumonia", "Oesophageal candidiasis", "Tuberculosis", "Cerebral toxoplasmosis", "Cryptococcal meningitis", "Cytomegalovirus retinitis", "Kaposi sarcoma", "Lymphoma"] },
    { label: "Antiretroviral classes", items: ["Nucleoside reverse transcriptase inhibitors", "Non-nucleoside reverse transcriptase inhibitors", "Integrase inhibitors", "Protease inhibitors", "Entry inhibitors"] },
    { label: "Prevention", items: ["Condoms", "Treatment as prevention", "PrEP", "PEP within 72 hours", "Antenatal screening", "Needle exchange"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, sore throat and aching a few weeks after a risk", node: "seroconversion", presents: ["fever", "sore-throat", "muscle-pain-myalgia"], claims: ["INF-HIV-010"] },
      { text: "No symptoms: found by screening, partner notification or antenatal testing", node: "decline" },
      { text: "Weight loss, night sweats, chronic diarrhoea, fatigue", node: "wasting", presents: ["weight-loss", "night-sweats", "diarrhoea", "fatigue"] },
      { text: "Dry cough and breathlessness on exertion over weeks", node: "oi", presents: ["breathlessness", "cough"], claims: ["INF-HIV-010"] },
    ],
    signs: [
      { text: "Maculopapular rash on the trunk with mouth ulcers", node: "seroconversion", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Generalised lymphadenopathy", node: "decline", presents: ["lymphadenopathy"] },
      { text: "Oral candida, oral hairy leukoplakia, seborrhoeic dermatitis, shingles scars", node: "wasting" },
      { text: "Oxygen saturation that falls on walking, with a nearly clear chest", node: "oi" },
      { text: "Purple skin or palatal lesions of Kaposi sarcoma", node: "oi", presents: ["skin-lesion"] },
    ],
    labs: [
      { text: "Positive combined HIV antigen and antibody test", node: "test", claims: ["INF-HIV-020"] },
      { text: "Low CD4 count and high viral load before treatment", node: "counts" },
      { text: "Lymphopenia, thrombocytopenia or raised globulins as incidental clues", node: "wasting" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Fourth-generation combined HIV p24 antigen and antibody test on venous blood",
        shows: {
          beginner: "Whether the virus, or the body's antibodies to it, are present.",
          student: "Positive in most people by about 4 weeks after infection. If the exposure was recent and the test is negative, repeat after the window period (taken as 45 days for a laboratory test). Any doctor can offer the test with ordinary verbal consent.",
        },
        node: "test",
        claims: ["INF-HIV-001"],
      },
      { test: "Point-of-care or self-sampling tests", shows: "Useful for access; a reactive result needs laboratory confirmation and the window period is longer.", node: "test", claims: ["INF-HIV-001"] },
    ],
    confirmatory: [
      { test: "Confirmatory laboratory assay on the first sample and a second sample to confirm identity", shows: "Confirms infection and distinguishes HIV-1 from HIV-2 before the diagnosis is given.", node: "test", claims: ["INF-HIV-020"] },
      { test: "CD4 count and HIV viral load", shows: "Degree of immunodeficiency and baseline viraemia.", node: "counts", claims: ["INF-HIV-020"] },
    ],
    definitive: [
      { test: "Baseline work-up in the HIV clinic: resistance testing, hepatitis B and C, syphilis and other sexually transmitted infections, tuberculosis screening, renal and liver function, lipids, HLA-B*57:01 if abacavir is considered, cervical screening", shows: "Guides drug choice and finds co-infections.", node: "entry", claims: ["INF-HIV-020"] },
      { test: "Directed tests for opportunistic disease, for example chest X-ray and induced sputum or bronchoalveolar lavage for PCP", shows: "Bilateral perihilar shadowing and the organism on staining or PCR.", node: "oi", claims: ["INF-HIV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "After a significant exposure: PEP as soon as possible and no later than 72 hours, continued for 28 days, through a sexual health clinic or emergency department", claims: ["INF-HIV-020"] },
      { action: "Treat presenting opportunistic infection promptly, for example high-dose co-trimoxazole for PCP, with corticosteroids if hypoxic", claims: ["INF-HIV-020"] },
    ],
    firstLine: [
      { action: "Start combination ART in everyone with HIV, whatever the CD4 count: usually two nucleoside reverse transcriptase inhibitors plus an integrase inhibitor, taken daily for life", claims: ["INF-HIV-020"] },
      { action: "Support with the diagnosis, adherence and disclosure; partner notification and testing of partners and children at risk", claims: ["INF-HIV-020"] },
    ],
    definitive: [
      { action: "Monitor viral load to confirm suppression to undetectable, with CD4 count, drug toxicity and interaction checks; explain that an undetectable viral load means no sexual transmission", claims: ["INF-HIV-020"] },
      { action: "Prophylaxis and health maintenance: co-trimoxazole while the CD4 count is below 200, vaccinations (avoiding live vaccines at low counts), cardiovascular risk, annual cervical screening", claims: ["INF-HIV-020"] },
      { action: "Prevention for partners and people at risk: condoms and PrEP with tenofovir and emtricitabine", claims: ["INF-HIV-020"] },
    ],
    escalation: [
      { action: "Pregnancy: ART for the mother, mode of birth guided by viral load near term, antiretroviral prophylaxis for the baby and formula feeding as the recommended option", claims: ["INF-HIV-020"] },
      { action: "Virological failure, resistance, advanced disease or immune reconstitution syndrome: specialist HIV team; always check interactions before prescribing any new medicine", claims: ["INF-HIV-020"] },
    ],
  },
  reasoning: [
    { answer: "CD4 helper cells coordinate macrophages, B cells and cytotoxic T cells." },
    { answer: "HIV enters CD4 cells, integrates into their genome and replicates continuously, depleting them over years." },
    { answer: "Progressive loss of cell-mediated immunity, then opportunistic infections and virus-driven cancers once the count is low." },
    { answer: "A glandular fever-like illness at seroconversion, then nothing for years, then indicator conditions or an opportunistic infection." },
    { answer: "Seroconversion: infectious mononucleosis, cytomegalovirus, streptococcal pharyngitis, secondary syphilis, drug rash. Late: lymphoma, tuberculosis, other causes of immunodeficiency." },
    { answer: "Breathlessness with exertional desaturation, headache or focal neurology, visual loss, or a recent exposure still inside the 72-hour window." },
    { answer: "Suppress replication with three drugs acting at two points in the life cycle, so that CD4 cells recover and transmission stops." },
    { answer: "CD4 count (prophylaxis, timing around infections), resistance and co-infection (drug choice), pregnancy, and drug interactions." },
  ],
  twist: {
    change: "Suppose instead he had attended the morning after the exposure, feeling well, and asked for an HIV test.",
    consequence: "A test then would show only his status before the exposure. The priority would be post-exposure prophylaxis, started at once because he is inside the 72-hour window, with a baseline test and a repeat test after the course and the window period.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with untreated HIV can be well for years and then develop Pneumocystis pneumonia.",
      prompt: "What is happening to the CD4 count, and what do those cells normally do?",
      keyPoints: ["Virus infects CD4 T helper cells", "Persistent replication and immune activation", "Gradual CD4 decline during clinical latency", "Below about 200, cell-mediated immunity fails"],
      model: "After the initial burst of replication the immune response holds the virus at a set point, but replication continues and CD4 cells are steadily lost. Because these cells coordinate cell-mediated immunity, organisms normally contained by it, such as Pneumocystis jirovecii, cause disease once the count falls below about 200 cells per microlitre.",
      rule: "CD4 falls silently; infections announce it.",
    },
    q2: {
      kind: "recognition",
      stem: "A 41-year-old woman has had three weeks of dry cough and worsening breathlessness. Her chest is clear, but her oxygen saturation falls from 96% to 87% on walking. She has oral thrush and has lost weight.",
      prompt: "What is the likely diagnosis and the underlying condition to test for?",
      keyPoints: ["Subacute dry cough and breathlessness", "Exertional desaturation with few chest signs", "Oral candida and weight loss", "Test for HIV"],
      model: "Pneumocystis jirovecii pneumonia as the presentation of advanced HIV. Arrange a chest X-ray, an HIV test and CD4 count, and start high-dose co-trimoxazole.",
      answerLabel: "PCP in advanced HIV",
      rule: "Desaturates on walking, clear chest: think PCP.",
    },
    q3: {
      kind: "management",
      stem: "A 27-year-old man attends the emergency department 30 hours after receptive anal sex without a condom with a partner known to have HIV who is not on treatment.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Start post-exposure prophylaxis now", why: "Correct. A high-risk exposure within 72 hours; every hour of delay lowers the benefit." },
        { text: "HIV test now and start treatment only if positive", why: "A test now shows only his baseline status and cannot detect this exposure.", errorType: "sequencing" },
        { text: "Reassure and repeat an HIV test in three months", why: "Misses the chance to prevent infection.", errorType: "application" },
        { text: "Start pre-exposure prophylaxis", why: "PrEP is taken before exposure and uses fewer drugs.", errorType: "discrimination" },
        { text: "Wait for the partner's viral load result before deciding", why: "Do not delay; PEP can be stopped if the risk proves negligible.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "PEP is a 28-day course of combination antiretrovirals started as early as possible within 72 hours, with baseline and follow-up testing.",
      rule: "PEP: within 72 hours, for 28 days.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman had a condom split with a casual partner 10 days ago. She is well. A fourth-generation laboratory HIV test today is negative.",
      lead: "What should she be told?",
      options: [
        { text: "The test is too early to exclude infection and should be repeated after the window period", why: "Correct. Antigen and antibody may not yet be detectable at 10 days." },
        { text: "She does not have HIV and needs no further test", why: "A negative result inside the window period is not conclusive.", errorType: "threshold" },
        { text: "She should start antiretroviral therapy while awaiting a repeat test", why: "Treatment is for confirmed infection; PEP is no longer possible after 72 hours.", errorType: "sequencing" },
        { text: "Only a CD4 count can exclude early infection", why: "The CD4 count is not a diagnostic test.", errorType: "knowledge" },
        { text: "A rapid finger-prick test today would be more reliable", why: "Point-of-care tests have a longer window period.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Fourth-generation tests detect most infections by about 4 weeks; a negative test is confirmed after the window period.",
      rule: "Negative in the window is not negative.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with HIV not on treatment, CD4 count 60 cells per microlitre, has two weeks of headache, fever, a seizure and left arm weakness. CT shows several ring-enhancing lesions.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Cerebral toxoplasmosis", why: "Correct. Multiple ring-enhancing lesions with focal signs at a very low CD4 count." },
        { text: "Cryptococcal meningitis", why: "Causes headache and raised pressure, usually without focal ring-enhancing lesions.", errorType: "discrimination" },
        { text: "Cytomegalovirus retinitis", why: "Presents with visual loss and floaters.", errorType: "reading" },
        { text: "Pneumocystis jirovecii infection", why: "A lung infection.", errorType: "knowledge" },
        { text: "HIV seroconversion illness", why: "Occurs weeks after infection with a preserved CD4 count.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Reactivated Toxoplasma gondii is the commonest cause of focal brain lesions in advanced HIV; primary cerebral lymphoma is the main alternative, usually a single lesion.",
      rule: "Many ring lesions in advanced HIV: toxoplasmosis.",
    },
  },
  levels: {
    "Exposure to HIV by sex, blood or from mother to child": { beginner: "Virus caught through sex, blood or at birth" },
    "Virus enters CD4 cells and integrates into their DNA": { beginner: "Virus gets inside helper cells for good" },
    "Burst of viral replication with very high viral load": { beginner: "Virus multiplies fast in the first weeks" },
    "Seroconversion illness: fever, sore throat, rash, lymphadenopathy": { beginner: "A flu-like illness with a rash" },
    "p24 antigen, then HIV antibody, become detectable": { beginner: "Blood test turns positive" },
    "Chronic immune activation and gradual loss of CD4 cells": { beginner: "Helper cells are slowly worn down" },
    "Falling CD4 count and detectable viral load": { beginner: "Fewer helper cells, virus in the blood" },
    "Opportunistic infections and AIDS-defining cancers": { beginner: "Unusual infections and cancers" },
    "Weight loss, oral candida, recurrent shingles, lymphadenopathy": { beginner: "Weight loss, thrush, shingles, swollen glands" },
  },
  enquiry: {
    opening: "Treatment can make HIV undetectable in the blood for decades, yet if the tablets stop the virus is back within weeks.",
    questions: [
      {
        question: "Why does antiretroviral therapy suppress HIV but not cure it?",
        status: "established",
        answer: {
          beginner: "Some infected cells go to sleep with the virus's instructions hidden inside their DNA. The medicines cannot reach sleeping virus, and when treatment stops these cells wake and restart the infection.",
          student: "HIV integrates as provirus into long-lived resting memory CD4 cells. These express no viral protein, so they are invisible to immunity and unaffected by drugs that block replication. This latent reservoir decays extremely slowly, which is why ART is lifelong.",
          advanced: "The reservoir is maintained partly by proliferation of infected clones rather than new infection. Cure has been reported only in a very small number of people after stem cell transplantation for cancer from donors lacking functional CCR5, which is not a general treatment. Strategies to reverse latency or silence it permanently remain experimental.",
        },
        discriminate: "If ongoing low-level replication rather than latent cells maintained infection, adding more drugs would shrink the reservoir; intensification studies have not shown this.",
        limits: "The reservoir is hard to measure: most integrated provirus is defective, and tissue sites are rarely sampled.",
        claims: ["INF-HIV-010"],
      },
    ],
  },
  sources: [S.ng60, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-HIV-010", text: "HIV transmission, entry through CD4 and co-receptors, reverse transcription and integration, primary viraemia and seroconversion illness (typically 2 to 6 weeks after exposure), clinical latency with CD4 decline, indicator conditions, opportunistic infections by CD4 count (PCP and candidiasis below about 200), AIDS-defining cancers, the latent reservoir and immune reconstitution syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-HIV-001", text: "NICE NG60: make both fourth-generation serological testing (detecting HIV antibody and p24 antigen together, positive about 1 month after infection) and point-of-care testing available. In all areas, offer and recommend HIV testing in hospital, emergency departments and general practice to people not previously diagnosed who have symptoms or an indicator condition (for example an infectious mononucleosis-like illness), come from a country or group with a high rate of HIV, are men who have sex with men or trans women who have sex with men not tested in the past year, have a sexually transmitted infection, have injected drugs, or are partners of someone with or at high risk of HIV. Routinely test at first attendance at drug dependency, termination of pregnancy, hepatitis B, hepatitis C, lymphoma and tuberculosis services, and everyone attending sexual health services. In high prevalence areas (2 to 5 per 1,000 people aged 15 to 59), also test everyone having blood taken for another reason in hospital and new registrants in general practice; in extremely high prevalence areas (5 or more per 1,000), test everyone admitted to hospital. Retest after the window period if recently exposed, and recommend at least annual testing for groups with a high rate of HIV, every 3 months for men who have sex with men having condomless sex with new or casual partners.", source: "nice-ng60", locator: "Recommendations 1.1.2 to 1.1.10, 1.2.5 and 1.2.6; Terms used in this guideline", review: "unreviewed" },
    { id: "INF-HIV-020", text: "Laboratory confirmation on a second sample and the window period quoted by specialist bodies; baseline CD4 count, viral load, resistance and co-infection screening; ART for everyone regardless of CD4 count, usually two nucleoside reverse transcriptase inhibitors plus an integrase inhibitor; undetectable equals untransmittable; PEP within 72 hours for 28 days; PrEP with tenofovir and emtricitabine; co-trimoxazole prophylaxis below a CD4 count of 200 and for treatment of PCP with steroids if hypoxic; management in pregnancy including formula feeding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
