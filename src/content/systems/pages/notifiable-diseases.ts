import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Notifiable diseases and the public health response. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass (England framing); lists and timings not checked against UK guidance.
 */
export const notifiableDiseases: TopicPage = {
  slug: "notifiable-diseases",
  vignette: {
    text:
      "A 19-year-old university student living in a shared hall of residence is brought to the emergency department with fever, headache, neck stiffness and a non-blanching rash. She is treated immediately with intravenous antibiotics and admitted. Blood cultures and a throat swab are sent. Her flatmates are in the waiting room.",
    question: "Beyond treating her, what must the doctor do now, and why should it not wait for the laboratory result?",
    reveal:
      "Suspected meningococcal disease is a notifiable disease. The doctor has a legal duty to notify the local health protection team on clinical suspicion, by telephone because it is urgent, without waiting for confirmation. The health protection team then identifies close contacts such as household and hall contacts, arranges antibiotic prophylaxis and, where relevant, vaccination, and watches for further cases.",
  },
  summary: {
    beginner:
      "Some infections can spread quickly or cause outbreaks. For these, doctors must by law tell the public health team as soon as they suspect them, even before tests confirm it. The team then protects other people, for example by tracing contacts, giving preventive medicine or vaccines, or finding the source of food poisoning.",
    student:
      "In England, a registered medical practitioner must notify the proper officer of the local authority (in practice the UK Health Security Agency, UKHSA, health protection team) on clinical suspicion of a notifiable disease, without waiting for laboratory confirmation. Urgent cases are phoned through within 24 hours and all notifications made in writing within 3 days. Diagnostic laboratories separately notify specified causative agents. Patient consent is not needed. Commonly examined notifiable diseases include meningitis and meningococcal septicaemia, measles, mumps, rubella, whooping cough, scarlet fever, invasive group A streptococcal disease, tuberculosis, food poisoning and infectious bloody diarrhoea, acute infectious hepatitis, Legionnaires' disease, malaria, tetanus, diphtheria, cholera, typhoid and paratyphoid, botulism, rabies and viral haemorrhagic fevers. HIV and most sexually transmitted infections are not notifiable, though they are reported through separate confidential surveillance. Lists differ slightly in Scotland, Wales and Northern Ireland.",
    advanced:
      "Notification is a surveillance tool: clinical notification gives speed, laboratory reporting gives accuracy. Its value lies in action at the population level (contact prophylaxis, vaccination, exclusion, source control) and in trend data that guide immunisation policy. Under-notification is common, so surveillance figures underestimate true incidence.",
  },
  normal: {
    beginner: "Public health teams watch for infections across the whole community, not just in one patient.",
    student:
      "Health protection relies on surveillance: timely information on cases allows outbreaks to be detected and controlled, contacts to be protected and the success of vaccination programmes to be monitored.",
    advanced: "The basic reproduction number and the interval between infection and infectiousness determine how fast a public health response must be to break chains of transmission.",
  },
  keyPoints: [
    "Notify on clinical suspicion; do not wait for laboratory confirmation.",
    "Urgent cases by telephone to the health protection team; written notification within 3 days.",
    "Consent is not required: notification is a statutory duty.",
    "Notification triggers public health action: contact tracing, prophylaxis, vaccination, exclusion, source control.",
    "HIV and most sexually transmitted infections are not notifiable.",
  ],
  mechanism: [
    {
      id: "case",
      kind: "trigger",
      label: "A patient with a transmissible or public health infection",
      why: {
        beginner: "Someone becomes ill with an infection that could spread to others or point to a wider source.",
        student: "Diseases are listed because they spread person to person, come from a common source (food, water, environment), are preventable by vaccination or carry high mortality.",
      },
      claims: ["OTH-NOT-010"],
    },
    {
      id: "features",
      kind: "symptom",
      label: "Clinical features suggest a notifiable disease",
      from: [{ id: "case", verb: "presents with", type: "causes" }],
      why: {
        beginner: "Symptoms such as fever with a rash, bloody diarrhoea or a persistent cough raise suspicion.",
        student: "Examples: fever with non-blanching rash (meningococcal disease), fever, cough, conjunctivitis and maculopapular rash (measles), paroxysmal cough (pertussis), weight loss, night sweats and cough (tuberculosis), bloody diarrhoea (food poisoning, haemolytic uraemic syndrome risk).",
      },
      claims: ["OTH-NOT-010"],
    },
    {
      id: "notify",
      kind: "process",
      label: "Doctor notifies the health protection team on suspicion",
      from: [{ id: "features", verb: "places a legal duty to", type: "causes" }],
      predict: "Should the doctor wait for the culture result before notifying?",
      why: {
        beginner: "The doctor tells the public health team straight away, without waiting for test results.",
        student: "Statutory duty on the registered medical practitioner who suspects the disease; urgent conditions by telephone, all in writing within 3 days. No consent is required; the patient should be told that notification is happening.",
      },
      claims: ["OTH-NOT-020"],
    },
    {
      id: "lab",
      kind: "lab",
      label: "Laboratory confirms and reports the organism",
      from: [{ id: "case", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "The lab identifies the germ and also tells the public health team.",
        student: "Culture, PCR, serology or typing; laboratories report notifiable causative agents separately, and typing links cases in an outbreak.",
      },
      claims: ["OTH-NOT-010"],
    },
    {
      id: "action",
      kind: "process",
      label: "Public health action: trace, protect, exclude, find the source",
      from: [
        { id: "notify", verb: "triggers", type: "causes" },
        { id: "lab", verb: "refines", type: "causes" },
      ],
      why: {
        beginner: "The team finds people who were close to the patient and gives them medicine or vaccines, keeps infectious people away from others when needed, and looks for the source.",
        student: "Contact tracing, antibiotic prophylaxis (for example close contacts of meningococcal disease), post-exposure vaccination or immunoglobulin (for example measles), exclusion from school, work or food handling, inspection of food premises and water systems, outbreak control meetings.",
      },
      claims: ["OTH-NOT-020"],
    },
    {
      id: "surveillance",
      kind: "process",
      label: "Surveillance data guide vaccination and policy",
      from: [{ id: "action", verb: "feeds", type: "causes" }],
      why: {
        beginner: "Counting cases shows whether vaccines are working and where infections are rising.",
        student: "National data show trends, detect outbreaks across areas and inform changes to immunisation schedules and travel advice.",
      },
      claims: ["OTH-NOT-010"],
    },
    {
      id: "outbreak",
      kind: "complication",
      label: "Delay allows secondary cases and outbreaks",
      from: [{ id: "notify", verb: "if delayed or missed allows", type: "risk" }],
      why: {
        beginner: "If no one tells the public health team, more people can catch the infection.",
        student: "Secondary cases occur within the incubation period; prophylaxis and post-exposure vaccination work only within limited time windows, so speed matters.",
      },
      claims: ["OTH-NOT-010"],
    },
    {
      id: "underreport",
      kind: "complication",
      label: "Under-notification underestimates disease",
      from: [{ id: "surveillance", verb: "is weakened by", type: "worsens" }],
      why: {
        beginner: "When doctors forget to notify, the true number of cases is hidden.",
        student: "Notification rates are incomplete, especially for food poisoning, which limits outbreak detection and planning.",
      },
      uncertain: true,
      claims: ["OTH-NOT-010"],
    },
  ],
  mindMap: [
    { label: "Vaccine-preventable", items: ["Measles", "Mumps", "Rubella", "Whooping cough", "Diphtheria", "Tetanus", "Polio", "Chickenpox"] },
    { label: "Meningitis and invasive", items: ["Meningococcal disease", "Bacterial meningitis", "Invasive group A streptococcus", "Scarlet fever"] },
    { label: "Food and water", items: ["Food poisoning", "Infectious bloody diarrhoea", "Typhoid and paratyphoid", "Cholera", "Botulism", "Legionnaires' disease", "Acute infectious hepatitis"] },
    { label: "Other", items: ["Tuberculosis", "Malaria", "Rabies", "Viral haemorrhagic fevers", "Leprosy", "COVID-19", "Mpox"] },
    { label: "Not notifiable", items: ["HIV", "Most sexually transmitted infections", "Seasonal influenza (only zoonotic influenza is notifiable)"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever with headache, neck stiffness or a non-blanching rash", node: "features", presents: ["fever", "purpuric-petechial-rash", "headache", "neck-pain-stiffness"], claims: ["OTH-NOT-010"] },
      { text: "Fever, cough, conjunctivitis and a spreading rash", node: "features", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Bloody diarrhoea or a cluster of gastroenteritis linked to food", node: "features", presents: ["diarrhoea"] },
      { text: "Chronic cough, weight loss and night sweats", node: "features", presents: ["cough", "night-sweats", "weight-loss"] },
      { text: "Jaundice with an infectious history", node: "features", presents: ["jaundice"] },
    ],
    signs: [
      { text: "Non-blanching petechial or purpuric rash", node: "features", claims: ["OTH-NOT-010"] },
      { text: "Unvaccinated or recent travel history", node: "case", presents: ["vaccination"] },
    ],
    labs: [
      { text: "Positive culture, PCR or serology for a notifiable organism", node: "lab", claims: ["OTH-NOT-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis with history of contacts, travel, vaccination and food",
        shows: {
          beginner: "The story and examination are enough to suspect the disease and notify.",
          student: "Notification rests on clinical suspicion. Ask about close contacts, settings (school, care home, food handling), travel and immunisation status, which the health protection team will need.",
        },
        node: "features",
        claims: ["OTH-NOT-020"],
      },
    ],
    confirmatory: [
      { test: "Cultures, PCR, serology or stool testing as appropriate", shows: "Identifies the organism; samples should be sent before or promptly after treatment where possible, but treatment is not delayed.", node: "lab", claims: ["OTH-NOT-020"] },
    ],
    definitive: [
      { test: "Reference laboratory typing", shows: "Strain typing links cases and confirms or excludes an outbreak.", node: "lab", claims: ["OTH-NOT-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the patient first (for example immediate antibiotics in suspected meningococcal disease) and use appropriate isolation and infection control", claims: ["OTH-NOT-020"] },
      { action: "Notify the local health protection team on suspicion; urgent cases also by telephone within 24 hours", claims: ["OTH-NOT-001"] },
    ],
    firstLine: [
      { action: "Report every case through the online notification service within 3 days, including details of contacts and settings", claims: ["OTH-NOT-001", "OTH-NOT-020"] },
      { action: "Tell the patient or family that notification is a legal requirement; consent is not needed", claims: ["OTH-NOT-001"] },
    ],
    definitive: [
      { action: "Health protection team leads contact tracing, prophylaxis, post-exposure vaccination or immunoglobulin, exclusion advice and source investigation", claims: ["OTH-NOT-001", "OTH-NOT-020"] },
    ],
    escalation: [
      { action: "Clusters, unusual organisms or high-consequence infections: outbreak control team and specialist infectious disease and infection control input", claims: ["OTH-NOT-020"] },
    ],
  },
  reasoning: [
    { answer: "Public health surveillance tracks infections across the community so that spread can be stopped." },
    { answer: "A patient develops an infection that can spread, comes from a shared source or is vaccine-preventable." },
    { answer: "Unchecked, it causes secondary cases and outbreaks in households, schools, care homes and the wider public." },
    { answer: "Recognisable clinical syndromes: fever with rash, meningism, bloody diarrhoea, chronic cough, jaundice." },
    { answer: "Many illnesses look similar; notification does not need certainty, only reasonable clinical suspicion." },
    { answer: "Meningococcal disease, measles in a vulnerable setting, diphtheria, viral haemorrhagic fever and food-borne clusters need immediate telephone notification." },
    { answer: "Treat the patient, notify on suspicion, and let the health protection team protect contacts and find the source." },
    { answer: "Pregnancy, immunosuppression or infancy among contacts, and settings such as care homes or food handling, change the public health response." },
  ],
  twist: {
    change: "The patient is instead a 30-year-old with newly diagnosed HIV infection.",
    consequence: "HIV is not a notifiable disease under the regulations. Management focuses on treatment and confidential partner notification through sexual health services, with consent, rather than statutory notification.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why notification is made on clinical suspicion rather than after laboratory confirmation.",
      prompt: "Think about time windows for protecting contacts.",
      keyPoints: ["Contacts may already be incubating", "Prophylaxis and vaccination effective only early", "Laboratory results take time", "Lab reporting adds accuracy later"],
      model: "Contacts can become ill within the incubation period, and prophylaxis or post-exposure vaccination works only if given early. Waiting days for confirmation would lose that window, so clinicians notify on suspicion for speed while laboratory reporting adds accuracy afterwards.",
      rule: "Suspect, then notify.",
    },
    q2: {
      kind: "recognition",
      stem: "A child has fever, cough, coryza, conjunctivitis and a maculopapular rash spreading from behind the ears; he is unvaccinated.",
      prompt: "What should the doctor do besides supportive care?",
      keyPoints: ["Suspected measles", "Notifiable", "Telephone the health protection team", "Contacts may need post-exposure prophylaxis", "Isolation"],
      model: "Suspected measles is notifiable: isolate the child and telephone the health protection team, which will assess vulnerable contacts (pregnant women, infants, immunosuppressed people) for post-exposure protection.",
      answerLabel: "Notify suspected measles",
      rule: "Fever, rash, unvaccinated: notify.",
    },
    q3: {
      kind: "management",
      stem: "A GP strongly suspects meningococcal septicaemia in a teenager and gives antibiotics before ambulance transfer.",
      lead: "When should the case be notified?",
      options: [
        { text: "Now, on clinical suspicion, by telephone to the health protection team", why: "Correct. Urgent notifiable disease: notify on suspicion." },
        { text: "After blood culture confirmation", why: "Waiting loses time for contact prophylaxis.", errorType: "sequencing" },
        { text: "Only if the patient consents", why: "Statutory duty; consent is not required.", errorType: "knowledge" },
        { text: "Within 3 days in writing only", why: "Urgent cases need telephone notification as well.", errorType: "threshold" },
        { text: "The hospital will notify, so the GP need not", why: "The duty applies to the doctor who suspects it; duplicate notification is acceptable.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Urgent notifiable diseases are phoned through on suspicion; the written notification follows.",
      rule: "Urgent: phone now.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "Which of these is not a notifiable disease in England?",
      lead: "Choose one.",
      options: [
        { text: "HIV infection", why: "Correct. Reported through separate confidential surveillance, not statutory notification." },
        { text: "Tuberculosis", why: "Notifiable.", errorType: "knowledge" },
        { text: "Mumps", why: "Notifiable.", errorType: "knowledge" },
        { text: "Food poisoning", why: "Notifiable.", errorType: "knowledge" },
        { text: "Malaria", why: "Notifiable.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "HIV and most sexually transmitted infections are not notifiable; they are reported anonymously through sexual health surveillance.",
      rule: "HIV: not notifiable.",
    },
    q5: {
      kind: "management",
      stem: "Several guests develop bloody diarrhoea after the same wedding meal. One child has reduced urine output.",
      lead: "Which action best addresses the public health risk?",
      options: [
        { text: "Notify the health protection team so the source can be investigated and contacts advised", why: "Correct. A food-borne cluster needs source control and exclusion advice." },
        { text: "Treat each patient individually without informing anyone", why: "Misses the chance to stop further cases.", errorType: "application" },
        { text: "Prescribe antibiotics to all guests", why: "Not routine; may be harmful in some infections.", errorType: "knowledge" },
        { text: "Wait for stool results before notifying", why: "Notify on suspicion.", errorType: "sequencing" },
        { text: "Report on the Yellow Card scheme", why: "That is for adverse drug reactions.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Clusters of food poisoning are notified so the source can be traced, food handlers excluded where needed and others protected; the child needs assessment for haemolytic uraemic syndrome.",
      rule: "Cluster: notify and find the source.",
    },
  },
  levels: {
    "A patient with a transmissible or public health infection": { beginner: "Someone has a catching infection" },
    "Clinical features suggest a notifiable disease": { beginner: "Symptoms raise suspicion" },
    "Doctor notifies the health protection team on suspicion": { beginner: "The doctor tells public health" },
    "Laboratory confirms and reports the organism": { beginner: "The lab confirms the germ" },
    "Public health action: trace, protect, exclude, find the source": { beginner: "Public health protects others" },
    "Surveillance data guide vaccination and policy": { beginner: "Counting cases guides vaccines" },
    "Delay allows secondary cases and outbreaks": { beginner: "Delay lets it spread" },
    "Under-notification underestimates disease": { beginner: "Missed reports hide true numbers" },
  },
  enquiry: {
    opening: "Doctors are legally required to notify, yet many notifiable cases are never reported.",
    questions: [
      {
        question: "Why does clinician notification persist alongside laboratory reporting if laboratories are more complete for confirmed infections?",
        status: "established",
        answer: {
          beginner: "Doctors can raise the alarm earlier than the lab, and some cases are never tested.",
          student: "Clinical notification gives speed and captures cases that are never tested or confirmed, which matters for diseases where contacts need protection within days. Laboratory reporting provides accuracy and typing. The two systems complement each other.",
          advanced: "The balance between them varies by disease: for food poisoning, laboratory data dominate surveillance, whereas for meningococcal disease and measles the clinical call drives immediate action. How best to integrate electronic reporting from both is still being developed.",
        },
        discriminate: "Comparing the timing of first clinical notification with laboratory reports for the same cases shows how much earlier action begins.",
        limits: "Both systems under-count; true incidence needs community studies.",
        claims: ["OTH-NOT-010"],
      },
    ],
  },
  sources: [S.ukhsaNotifiable, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTH-NOT-010", text: "Purpose of notification and surveillance, reasons diseases are listed, clinical features of common notifiable diseases, laboratory confirmation and typing, incubation periods and time windows for prophylaxis, under-notification, and the complementary roles of clinical and laboratory reporting. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTH-NOT-001", text: "In England, registered medical practitioners must report any suspected notifiable disease to UKHSA without waiting for laboratory confirmation: urgent diseases by telephone to the local health protection team within 24 hours, and all cases through the online service within 3 days. Urgent examples include acute meningitis, meningococcal septicaemia, measles, acute infectious hepatitis, enteric fever, infectious bloody diarrhoea, HUS, invasive group A streptococcal disease, Legionnaires disease, diphtheria, mpox and viral haemorrhagic fever; routine examples include chickenpox, mumps, rubella, scarlet fever, COVID-19, CJD, leprosy and acute encephalitis (TB, malaria and tetanus become urgent in stated situations; whooping cough is urgent in the acute phase). Confidential patient information can be shared without consent for this purpose.", source: "ukhsa-notifiable-diseases", locator: "How to report; Diseases you must report; Why you must report", review: "unreviewed" },
    { id: "OTH-NOT-020", text: "Statutory duty in England to notify the proper officer (UKHSA health protection team) on clinical suspicion; urgent cases by telephone within 24 hours and written notification within 3 days; consent not required; the list of notifiable diseases and exclusions such as HIV; treatment and infection control first; public health actions of contact tracing, prophylaxis, post-exposure vaccination, exclusion and source investigation; outbreak control. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
