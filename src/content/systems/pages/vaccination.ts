import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vaccination (situational presentation): how vaccines create immune memory, and the decision pathway at a
 * vaccination encounter (eligibility, contraindications and precautions, live versus inactivated vaccines, consent
 * and hesitancy, anaphylaxis readiness, catch-up and reporting). Teaching draft, not clinically reviewed. Schedule,
 * consent and regulatory points are stated in general terms and have not yet been checked against UK guidance.
 */
export const vaccination: TopicPage = {
  slug: "vaccination",
  vignette: {
    text:
      "A mother brings her 13-month-old son to the practice nurse for his routine vaccinations, including the combined measles, mumps, rubella and varicella vaccine (MMRV). He has had a runny nose for 2 days but is feeding, playing and has no fever. His mother has read online that MMR causes autism and is unsure whether to go ahead. He has no known allergies, no previous reaction to vaccines and no condition or treatment that weakens his immune system.",
    question: "Should the vaccination go ahead today, and what is the first thing to do?",
    reveal:
      "Yes, if his mother consents. A minor illness without fever is not a reason to postpone, and there is no contraindication to a live vaccine. The first step is a conversation that explores her concern and gives clear, honest information: large studies have found no link between MMR and autism, and the original report claiming one was retracted. Measles is highly infectious and can cause pneumonia, encephalitis and death, and vaccination protects him and others. Record the discussion and the decision; if she declines today, leave the door open and offer a later appointment.",
  },
  summary: {
    beginner:
      "A vaccine shows the immune system a harmless version or part of a germ, so the body learns to recognise it and can fight it off quickly in future. Vaccines protect the person who has them and, when enough people are vaccinated, also protect those who cannot be. At a vaccination visit the clinician checks which vaccines are due, whether there is any reason not to give one, answers questions, gets consent and is ready to treat a rare severe allergic reaction.",
    student:
      "Vaccines induce adaptive immunity and immunological memory. Live attenuated vaccines (for example MMR, rotavirus, BCG, nasal influenza in children) give strong, long-lasting responses but are generally contraindicated in significant immunosuppression and in pregnancy. Inactivated, subunit, toxoid, conjugate and mRNA vaccines cannot cause the infection and are safe in immunosuppression, though responses may be weaker. True contraindications are few: confirmed anaphylaxis to a previous dose or a vaccine component, and live vaccines in significant immunosuppression or pregnancy. Postpone for acute febrile illness, not for minor illness. Follow the current national schedule (the Green Book and current UK schedule), including catch-up for incomplete histories; report suspected adverse reactions through the Yellow Card scheme.",
    advanced:
      "Conjugating polysaccharide antigens to a protein carrier recruits T-cell help, which is why conjugate vaccines work in infants whose responses to plain polysaccharides are poor. Herd immunity thresholds depend on a pathogen's transmissibility, so highly infectious diseases such as measles need very high population coverage to stop outbreaks. Vaccine hesitancy is better addressed by exploring concerns and giving a clear recommendation than by presenting facts alone; trust in the clinician matters.",
  },
  normal: {
    beginner: "After meeting a germ, the immune system remembers it and responds faster and harder the next time.",
    student:
      "Antigen-presenting cells carry antigen to lymph nodes, activating helper T cells and B cells. B cells mature in germinal centres into plasma cells producing high-affinity antibody and long-lived memory cells; cytotoxic T cells clear infected cells. A second exposure produces a rapid, stronger secondary response.",
    advanced: "Adjuvants enhance the innate signals that drive this response; maternal antibodies cross the placenta and protect young infants but can blunt their response to some live vaccines, which partly explains timing in the schedule.",
  },
  keyPoints: [
    "Vaccines create immune memory without the disease; high coverage also protects those who cannot be vaccinated.",
    "Few true contraindications: previous anaphylaxis to the vaccine or a component; live vaccines in significant immunosuppression or pregnancy.",
    "Minor illness without fever is not a reason to delay.",
    "Explore concerns, give honest information and a clear recommendation, obtain valid consent and record the discussion.",
    "Be ready to treat anaphylaxis: IM adrenaline is the first drug.",
  ],
  mechanism: [
    {
      id: "encounter",
      kind: "trigger",
      label: "A vaccine is due, requested or needed after exposure or travel",
      why: {
        beginner: "A visit happens because a routine vaccine is due, a person asks, or there is a special reason such as travel or pregnancy.",
        student: "Routine childhood and adult schedule, selective programmes (pregnancy, older adults, risk groups, healthcare workers), travel, post-exposure prophylaxis and catch-up for incomplete records.",
      },
      claims: ["INP-VAC-020"],
    },
    {
      id: "memory",
      kind: "process",
      label: "Antigen primes B and T cells and creates immune memory",
      from: [{ id: "encounter", verb: "aims to achieve", type: "causes" }],
      predict: "Why do some vaccines need several doses and a later booster?",
      why: {
        beginner: "The vaccine teaches the immune system what the germ looks like, so it can respond quickly later.",
        student: "Antigen presentation activates helper T cells and B cells; germinal centre reactions produce high-affinity antibody and memory cells. Repeated doses mature and strengthen the response.",
      },
      claims: ["INP-VAC-010"],
    },
    {
      id: "check",
      kind: "process",
      label: "Check record, eligibility, contraindications and precautions",
      from: [{ id: "encounter", verb: "requires", type: "causes" }],
      why: {
        beginner: "The clinician checks which vaccines have been given and whether there is any reason not to give one today.",
        student: "Review records; ask about previous reactions, allergies, immunosuppression (disease or drugs), pregnancy and acute febrile illness. Many reasons given for delay are not true contraindications (minor illness, prematurity, family history of reactions, egg allergy for most vaccines).",
      },
      claims: ["INP-VAC-020"],
    },
    {
      id: "type",
      kind: "process",
      label: "Live attenuated versus inactivated: matches vaccine to the person",
      from: [{ id: "check", verb: "decides", type: "causes" }],
      why: {
        beginner: "Some vaccines use a weakened live germ and are not safe for people whose immune system is very weak or in pregnancy.",
        student: "Live vaccines replicate and can cause disease in significant immunosuppression; inactivated and component vaccines are safe but may produce weaker responses. Household contacts of immunosuppressed people can usually still receive most live vaccines.",
      },
      claims: ["INP-VAC-010", "INP-VAC-020"],
    },
    {
      id: "consent",
      kind: "process",
      label: "Explore concerns, inform and obtain valid consent",
      from: [{ id: "check", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The clinician listens to worries, explains benefits and risks honestly and asks permission.",
        student: "Valid consent needs capacity, information and voluntariness. For children, a person with parental responsibility usually consents; young people may consent for themselves if they are competent. Record the discussion and decision.",
      },
      claims: ["INP-VAC-020"],
    },
    {
      id: "local",
      kind: "symptom",
      label: "Expected reactions: sore arm, mild fever, irritability",
      from: [{ id: "memory", verb: "commonly causes", type: "causes" }],
      why: {
        beginner: "A sore arm, a mild temperature or a grumpy day are common and settle quickly.",
        student: "Local pain, redness and swelling and short-lived fever are common; MMR can cause a mild rash or fever about a week or so later as the attenuated virus replicates.",
      },
      claims: ["INP-VAC-010"],
    },
    {
      id: "sero",
      kind: "lab",
      label: "Serology where response or immunity must be confirmed",
      from: [{ id: "memory", verb: "can be measured by", type: "reveals" }],
      why: {
        beginner: "Occasionally a blood test checks whether the vaccine has worked or someone is already immune.",
        student: "For example, hepatitis B surface antibody after vaccination in healthcare workers, or measles or varicella immunity after exposure in pregnancy or immunosuppression. Routine serology is not needed for most vaccines.",
      },
      claims: ["INP-VAC-020"],
    },
    {
      id: "anaph",
      kind: "complication",
      label: "Anaphylaxis (rare) or vaccine-associated disease in immunosuppression",
      from: [
        { id: "type", verb: "if misjudged can cause", type: "risk" },
        { id: "memory", verb: "rarely triggers", type: "risk" },
      ],
      why: "Anaphylaxis usually begins within minutes; facilities and trained staff must be ready. A live vaccine given in significant immunosuppression can cause disseminated vaccine-strain infection.",
      claims: ["INP-VAC-010", "INP-VAC-020"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Missed vaccination leads to preventable disease and outbreaks",
      from: [{ id: "consent", verb: "if declined or missed risks", type: "risk" }],
      why: "Falling coverage below herd immunity thresholds allows outbreaks (for example measles), harming unvaccinated children, infants too young to vaccinate and immunosuppressed people.",
      claims: ["INP-VAC-010"],
    },
  ],
  mindMap: [
    { label: "Vaccine types", items: ["Live attenuated (MMR, rotavirus, BCG, nasal influenza)", "Inactivated", "Subunit and toxoid", "Conjugate", "mRNA"] },
    { label: "Programmes", items: ["Routine childhood schedule", "Adolescent", "Pregnancy (pertussis, influenza and others)", "Older adults", "Risk groups", "Travel and occupational"] },
    { label: "True contraindications", items: ["Anaphylaxis to a previous dose or component", "Live vaccines in significant immunosuppression", "Live vaccines in pregnancy"] },
    { label: "Not contraindications", items: ["Minor illness without fever", "Prematurity", "Family history of reactions", "Egg allergy for most vaccines", "Breastfeeding"] },
    { label: "Red flags", items: ["Previous anaphylaxis", "Immunosuppressive drugs or disease", "Pregnancy with a live vaccine", "Acute febrile illness", "Signs of anaphylaxis after vaccination"] },
    { label: "Key tasks", items: ["Check records", "Screen contraindications", "Consent and documentation", "Anaphylaxis kit ready", "Yellow Card reporting", "Catch-up plan"] },
  ],
  presentation: {
    symptoms: [
      { text: "Routine vaccine due, incomplete or unknown vaccination history", node: "encounter" },
      { text: "Parental or personal concern about safety", node: "consent", presents: ["worried-parent"] },
      { text: "Previous reaction, allergy, immunosuppressive treatment or pregnancy", node: "check", presents: ["allergy-allergic-reaction", "normal-pregnancy-and-antenatal-care"] },
      { text: "Sore arm, mild fever or irritability after vaccination", node: "local", presents: ["fever"] },
      { text: "Itch, swelling of lips or face, wheeze or collapse within minutes", node: "anaph", presents: ["anaphylaxis-presentation", "wheeze"] },
    ],
    signs: [
      { text: "Temperature and general wellbeing before vaccination", node: "check", claims: ["INP-VAC-020"] },
      { text: "Local redness and swelling at the injection site", node: "local" },
      { text: "Urticaria, angioedema, stridor, wheeze, hypotension (anaphylaxis)", node: "anaph", presents: ["stridor"] },
    ],
    labs: [
      { text: "Hepatitis B surface antibody after vaccination in at-risk workers; measles or varicella immunity after exposure in selected people", node: "sero", claims: ["INP-VAC-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Check vaccination records (GP record, child health record) against the current UK schedule",
        shows: {
          beginner: "Shows which vaccines have been given and which are due.",
          student: "Identifies doses due and gaps needing catch-up; unknown history is generally treated as unvaccinated.",
        },
        node: "check",
        claims: ["INP-VAC-001", "INP-VAC-020"],
      },
      { test: "Pre-vaccination screen: previous reactions, allergies, immunosuppression, pregnancy, current febrile illness", shows: "True contraindications and precautions.", node: "check", claims: ["INP-VAC-020"] },
    ],
    confirmatory: [
      { test: "Serology in selected situations (hepatitis B response in healthcare workers; measles or varicella immunity after exposure in pregnancy or immunosuppression)", shows: "Whether protection is present or post-exposure prophylaxis is needed.", node: "sero", claims: ["INP-VAC-020"] },
    ],
    definitive: [
      { test: "Specialist allergy or immunology advice for suspected vaccine anaphylaxis or complex immunosuppression", shows: "Whether and how further doses can be given safely.", node: "anaph", claims: ["INP-VAC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Anaphylaxis after vaccination: call for help, IM adrenaline 500 micrograms (0.5 mL of 1 in 1000) in adults with age-adjusted doses in children, repeated if no improvement; ABCDE and emergency transfer", claims: ["INP-VAC-002"] },
    ],
    firstLine: [
      { action: "No contraindication: give the vaccines due today, using correct site, technique and cold chain", claims: ["INP-VAC-020"] },
      { action: "Hesitancy: explore concerns, give honest information and a clear recommendation, respect the decision and offer another opportunity", claims: ["INP-VAC-020"] },
      { action: "Acute febrile illness: postpone until recovered; minor illness without fever: proceed", claims: ["INP-VAC-020"] },
    ],
    definitive: [
      { action: "Incomplete or unknown history: plan catch-up according to national guidance", claims: ["INP-VAC-020"] },
      { action: "Significant immunosuppression or pregnancy: avoid live vaccines and use inactivated alternatives where available; seek specialist advice", claims: ["INP-VAC-020"] },
    ],
    escalation: [
      { action: "Report suspected adverse reactions through the Yellow Card scheme; seek specialist or local health protection advice for complex cases and after exposure to measles or varicella in vulnerable people", claims: ["INP-VAC-020"] },
    ],
  },
  reasoning: [
    { answer: "Antigen presentation activates T and B cells, producing antibody and long-lived memory so a later exposure meets a fast, strong response." },
    { answer: "Without vaccination the first exposure meets an unprimed immune system; a live vaccine in significant immunosuppression can itself cause disease." },
    { answer: "Missed vaccination allows serious preventable disease and outbreaks; vaccination commonly causes mild local or febrile reactions and rarely anaphylaxis." },
    { answer: "A routine appointment, a gap in the record, a question or concern, a special situation (pregnancy, travel, exposure), or a reaction after vaccination." },
    { answer: "At the encounter, separate: no contraindication (most); precaution or postponement (acute febrile illness); true contraindication (previous anaphylaxis; live vaccine with significant immunosuppression or pregnancy); and, after vaccination, expected reaction versus anaphylaxis." },
    { answer: "Previous anaphylaxis, significant immunosuppression, pregnancy with a live vaccine, and signs of anaphylaxis after vaccination." },
    { answer: "Check, screen, inform and consent, vaccinate with anaphylaxis readiness, record, and plan catch-up." },
    { answer: "A true contraindication changes the vaccine or needs specialist advice; acute febrile illness postpones; refusal leads to documentation and a later offer." },
  ],
  twist: {
    change: "The same boy has been taking high-dose oral corticosteroids for a month for a kidney condition, which are still continuing.",
    consequence: "Significant immunosuppression makes the live MMR vaccine inappropriate for now. Postpone MMR, seek specialist advice on timing after treatment, check that household contacts are fully vaccinated, and give any inactivated vaccines that are due.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a vaccinated person can fight off an infection faster than an unvaccinated person.",
      prompt: "What is left behind after the primary immune response?",
      keyPoints: ["Vaccine antigen activates helper T cells and B cells", "Germinal centres produce high-affinity antibody", "Long-lived plasma cells keep producing antibody", "Memory B and T cells persist", "Secondary response is faster and stronger"],
      model: "The vaccine antigen is presented to helper T cells, which help B cells mature in germinal centres into plasma cells making high-affinity antibody and long-lived memory cells. On real exposure, circulating antibody and memory cells respond within days rather than weeks, controlling the pathogen before disease develops.",
      rule: "Vaccines leave memory; memory is speed.",
    },
    q2: {
      kind: "recognition",
      stem: "Five minutes after a vaccination, a 16-year-old becomes flushed, wheezy, with swollen lips and a blood pressure of 78/40 mmHg.",
      prompt: "What is happening and what is the first drug?",
      keyPoints: ["Rapid onset after vaccination", "Airway swelling and wheeze", "Hypotension", "Anaphylaxis", "IM adrenaline first"],
      model: "Anaphylaxis. Call for help, lie her flat with legs raised (or sitting if breathing is difficult), give IM adrenaline 500 micrograms into the anterolateral thigh and repeat if no improvement, and follow ABCDE with emergency transfer.",
      answerLabel: "Anaphylaxis",
      rule: "Anaphylaxis: adrenaline IM, first.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which of these is a true contraindication to giving the MMR vaccine today?",
      lead: "Choose the best answer.",
      options: [
        { text: "Current treatment that causes significant immunosuppression", why: "Correct. MMR is a live vaccine." },
        { text: "A cold without fever", why: "Minor illness is not a reason to postpone.", errorType: "knowledge" },
        { text: "Egg allergy", why: "MMR can be given to children with egg allergy in standard settings.", errorType: "knowledge" },
        { text: "Born prematurely", why: "Vaccinate by chronological age.", errorType: "knowledge" },
        { text: "Sibling had a febrile reaction to MMR", why: "Family history of reactions is not a contraindication.", errorType: "application" },
      ],
      correct: 0,
      explanation: "True contraindications are few; most commonly cited reasons for delay are not valid.",
      rule: "Live vaccine, weak immunity: do not give.",
    },
    q4: {
      kind: "investigation",
      stem: "A newly qualified healthcare worker completed a hepatitis B vaccine course and works with sharps.",
      lead: "Which test confirms she is protected?",
      options: [
        { text: "Hepatitis B surface antibody level", why: "Correct. Shows a response to the vaccine." },
        { text: "Hepatitis B surface antigen", why: "Detects infection, not vaccine response.", errorType: "knowledge" },
        { text: "Hepatitis B core antibody", why: "Marks past infection; vaccination does not produce it.", errorType: "mechanism" },
        { text: "Liver function tests", why: "Do not measure immunity.", errorType: "application" },
        { text: "Full blood count", why: "Not relevant to vaccine response.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The vaccine contains surface antigen, so a protective response is shown by antibody to surface antigen.",
      rule: "Vaccine response to hep B: anti-HBs.",
    },
    q5: {
      kind: "management",
      stem: "A 4-month-old is due routine vaccines. She has a temperature of 39°C and is irritable and unsettled today.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Postpone vaccination, assess the febrile illness and rebook soon", why: "Correct. Acute febrile illness is a reason to postpone and the cause of fever needs assessment." },
        { text: "Vaccinate today as planned", why: "Postpone in acute febrile illness so a vaccine reaction is not confused with illness.", errorType: "threshold" },
        { text: "Never give these vaccines", why: "Postponement is temporary.", errorType: "knowledge" },
        { text: "Give paracetamol and vaccinate", why: "Does not address the febrile illness.", errorType: "application" },
        { text: "Check serology before vaccinating", why: "Not needed for routine infant vaccines.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A febrile, unsettled infant needs assessment for the cause of fever; vaccination is rescheduled promptly after recovery.",
      rule: "Febrile today: postpone, not cancel.",
    },
  },
  levels: {
    "A vaccine is due, requested or needed after exposure or travel": { beginner: "A vaccine is due" },
    "Antigen primes B and T cells and creates immune memory": { beginner: "The immune system learns the germ" },
    "Check record, eligibility, contraindications and precautions": { beginner: "Check it is safe to give" },
    "Live attenuated versus inactivated: matches vaccine to the person": { beginner: "Live or non-live vaccine" },
    "Explore concerns, inform and obtain valid consent": { beginner: "Listen, explain and ask permission" },
    "Expected reactions: sore arm, mild fever, irritability": { beginner: "Sore arm or mild fever" },
    "Serology where response or immunity must be confirmed": { beginner: "Blood test to check protection" },
    "Anaphylaxis (rare) or vaccine-associated disease in immunosuppression": { beginner: "Rare severe reaction" },
    "Missed vaccination leads to preventable disease and outbreaks": { beginner: "Missed vaccines allow outbreaks" },
  },
  enquiry: {
    opening: "Some vaccines give protection for decades after a short course, while others need boosting every year.",
    questions: [
      {
        question: "Why does protection from some vaccines last much longer than from others?",
        status: "emerging",
        answer: {
          beginner: "It depends partly on the vaccine and partly on the germ: some germs change their coat often, and some vaccines teach the immune system more lastingly than others.",
          student: "Live vaccines and those that generate long-lived plasma cells in bone marrow give durable antibody; influenza changes its surface proteins each season so needs updated vaccines; some responses wane (for example pertussis acellular vaccines).",
          advanced: "Why some antigens generate long-lived plasma cells and others do not is only partly understood; antigen persistence, adjuvant type, germinal centre duration and the pathogen's route of entry all seem to contribute.",
        },
        discriminate: "Do early markers of germinal centre activity after vaccination predict how long protection lasts?",
        limits: "Correlates of protection are not known for every vaccine, and long-term follow-up takes many years.",
        claims: ["INP-VAC-010"],
      },
    ],
  },
  sources: [S.rcukAnaphylaxis, S.cksImmChild, S.ukGuidance, S.textbook],
  claims: [
    { id: "INP-VAC-010", text: "Adaptive immunity and immunological memory after vaccination; germinal centres and long-lived plasma cells; live attenuated, inactivated, subunit, toxoid, conjugate and mRNA vaccines; T-cell help in conjugate vaccines; expected reactions; anaphylaxis and vaccine-strain disease in immunosuppression; herd immunity and outbreaks; durability of protection; absence of a link between MMR and autism. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INP-VAC-001", text: "UK routine childhood schedule: DTaP/IPV/Hib/HepB at 8, 12 and 16 weeks with a fourth dose at 18 months (children born on or after 1 July 2024); rotavirus at 8 and 12 weeks; MenB at 8 and 12 weeks with a booster at 1 year; PCV at 16 weeks with a booster at 1 year; MMRV at 1 year, then MMRV and DTaP/IPV boosters from 3 years 4 months; live attenuated nasal influenza yearly from age 2 through school years (inactivated vaccine if unsuitable and in a clinical risk group); HPV at 12 to 13 years; Td/IPV and MenACWY at 14 years. High-risk children and close contacts of immunocompromised people may need extra vaccines.", source: "nice-cks-immunizations-childhood", locator: "Summary", review: "unreviewed" },
    { id: "INP-VAC-002", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "INP-VAC-020", text: "Vaccination encounters and programmes in general terms; checking records against the current UK schedule (Green Book); screening for contraindications and precautions; true contraindications (anaphylaxis, live vaccines in significant immunosuppression and pregnancy); conditions that are not contraindications; postponing for acute febrile illness; valid consent and documentation; addressing hesitancy; selected serology; anaphylaxis treatment with IM adrenaline 500 micrograms in adults; catch-up; specialist advice; Yellow Card reporting. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
