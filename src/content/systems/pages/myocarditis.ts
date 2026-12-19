import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Myocarditis. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against guidance.
 */
export const myocarditis: TopicPage = {
  slug: "myocarditis",
  vignette: {
    text:
      "A 24-year-old student had a sore throat, aching muscles and fever ten days ago. For two days he has had a dull central chest pain, palpitations and breathlessness walking to lectures that he has never had before. He does not smoke and has no family history of heart disease. Pulse 112 beats per minute, blood pressure 102/68 mmHg. The ECG shows sinus tachycardia with ST elevation in several unrelated leads and frequent ventricular ectopic beats. Troponin is markedly raised.",
    question: "His troponin and ECG look like a heart attack. Why is that unlikely, and what else injures heart muscle?",
    reveal:
      "Acute myocarditis, most likely viral. Heart muscle cells have been damaged by a virus and by the immune response to it, which releases troponin and disturbs the heart's electrical activity. His age, the recent infection and ECG changes that do not follow one coronary artery point away from a blocked artery. He needs admission with cardiac monitoring, an echocardiogram and cardiac MRI, supportive treatment and a period away from strenuous exercise.",
  },
  summary: {
    beginner:
      "Myocarditis is inflammation of the heart muscle, most often after a viral infection. It can cause chest pain, breathlessness and palpitations, and it can look like a heart attack in a young person. Most people recover with rest and time. A few develop a weak heart or dangerous rhythm problems, so they are watched closely and told to avoid hard exercise for some months.",
    student:
      "Myocarditis is inflammation of the myocardium with myocyte injury that is not caused by ischaemia. Causes: viruses (the commonest in the UK), other infections (Chagas disease worldwide, Lyme disease, diphtheria), autoimmune and systemic disease (sarcoidosis, lupus, giant cell myocarditis), and drugs or toxins (immune checkpoint inhibitors, clozapine, alcohol, cocaine). It presents as chest pain mimicking an acute coronary syndrome, new heart failure, arrhythmia or, rarely, cardiogenic shock or sudden death. Troponin is raised and the ECG is abnormal but non-specific. Echocardiography assesses function, cardiac magnetic resonance imaging (MRI) supports the diagnosis, and endomyocardial biopsy is the definitive test, reserved for selected cases. Treatment is supportive: monitoring, heart failure therapy, treatment of arrhythmia and avoidance of strenuous exercise. Some cases progress to dilated cardiomyopathy.",
    advanced:
      "The clinical label covers very different diseases. Lymphocytic viral myocarditis usually resolves; giant cell and eosinophilic myocarditis and checkpoint-inhibitor myocarditis can be rapidly fatal and respond to immunosuppression, which is why histology matters in the patient who is deteriorating. Detecting viral genome in myocardium does not prove it is causing the inflammation, and the balance between viral persistence and autoimmunity in chronic disease is unresolved.",
  },
  normal: {
    beginner: "Heart muscle cells contract together in a coordinated wave set by the heart's electrical system. They are hardly ever replaced, so the ones we have must last.",
    student:
      "Cardiac myocytes are electrically coupled through gap junctions and contract as a syncytium. They are terminally differentiated with very little capacity for regeneration, so loss is repaired by fibrosis. Troponin is an intracellular contractile protein that appears in blood only when myocytes are injured.",
    advanced: "Fibrous scar is electrically inert and creates the substrate for re-entrant ventricular arrhythmia long after inflammation has settled.",
  },
  keyPoints: [
    "Young person, recent viral illness, chest pain and raised troponin: think myocarditis.",
    "Raised troponin means myocyte injury, not necessarily a blocked artery.",
    "ECG changes are non-specific and often do not fit one coronary territory.",
    "Cardiac MRI supports the diagnosis; biopsy is definitive but selective.",
    "Admit and monitor: arrhythmia and sudden deterioration occur.",
    "No strenuous exercise for some months after diagnosis.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Viral infection, autoimmune disease or a drug",
      why: {
        beginner: "A virus is the usual cause. Sometimes the immune system or a medicine attacks the heart muscle.",
        student: "Viruses include enteroviruses such as coxsackie B, adenovirus, parvovirus B19, human herpesvirus 6, influenza and SARS-CoV-2. Non-viral causes: Chagas disease, Lyme disease, diphtheria toxin, sarcoidosis, lupus, giant cell myocarditis, immune checkpoint inhibitors, clozapine and hypersensitivity reactions.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "injury",
      kind: "process",
      label: "Direct injury to heart muscle cells",
      from: [{ id: "cause", verb: "enters or attacks myocytes, causing", type: "causes" }],
      why: {
        beginner: "The virus gets into heart muscle cells and damages them.",
        student: "Viral entry and replication cause myocyte lysis and expose intracellular antigens.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Immune cells infiltrate the myocardium",
      from: [{ id: "injury", verb: "triggers an immune response in which", type: "causes" }],
      predict: "The immune response clears the virus. What else might it do to the heart muscle?",
      why: {
        beginner: "White cells arrive to clear the virus, but they also damage healthy muscle nearby.",
        student: "Innate then adaptive responses bring macrophages and T lymphocytes. Cytokines depress contractility, and cross-reactivity between viral and cardiac antigens can sustain injury after the virus has gone.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "necrosis",
      kind: "process",
      label: "Myocyte death, oedema and patchy scarring",
      from: [{ id: "immune", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Patches of heart muscle swell and die and are replaced by scar.",
        student: "Inflammation and necrosis are patchy and typically affect the outer or middle wall rather than the subendocardium, which is the pattern that distinguishes it from infarction on MRI.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Chest pain, palpitations and breathlessness after a viral illness",
      from: [{ id: "necrosis", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The inflamed heart aches, beats irregularly and tires easily.",
        student: "Pain may be pleuritic when the pericardium is also inflamed (myopericarditis) or indistinguishable from ischaemic pain. A viral prodrome in the preceding weeks is common but not invariable.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised troponin and non-specific ECG changes",
      from: [{ id: "necrosis", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Damaged heart cells leak a protein into the blood, and the heart tracing becomes abnormal.",
        student: "Troponin release reflects myocyte necrosis. ECG: sinus tachycardia, ST and T wave changes that may not follow a coronary territory, ectopics, conduction block. Inflammatory markers and natriuretic peptide may be raised. A normal ECG or troponin does not exclude it.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "pump",
      kind: "sign",
      label: "Impaired contraction: signs of heart failure",
      from: [{ id: "necrosis", verb: "weakens the ventricle, seen as", type: "causes" }],
      why: {
        beginner: "A weakened heart cannot keep up, so fluid collects in the lungs and legs.",
        student: "Global or regional left ventricular dysfunction: tachycardia, third heart sound, basal crackles, raised jugular venous pressure. In fulminant disease, cardiogenic shock.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "arrhythmia",
      kind: "complication",
      label: "Ventricular arrhythmia, heart block and sudden death",
      from: [{ id: "necrosis", verb: "disrupts conduction, risking", type: "risk" }],
      why: {
        beginner: "Inflamed and scarred muscle can set off dangerous heart rhythms.",
        student: "Inflammation and scar create re-entry circuits and can involve the conducting system. Myocarditis is a recognised cause of sudden death in young people, and exertion is thought to increase the risk during the active phase.",
      },
      claims: ["CV-MYO-010"],
    },
    {
      id: "dcm",
      kind: "complication",
      label: "Dilated cardiomyopathy",
      from: [{ id: "immune", verb: "if it persists leads to", type: "risk" }],
      why: {
        beginner: "In some people the heart stays stretched and weak after the illness.",
        student: "Persistent inflammation and fibrosis cause ventricular dilatation and chronic systolic dysfunction in a minority.",
      },
      claims: ["CV-MYO-010"],
    },
  ],
  mindMap: [
    { label: "Viral", items: ["Coxsackie B and other enteroviruses", "Adenovirus", "Parvovirus B19", "Human herpesvirus 6", "Influenza", "SARS-CoV-2"] },
    { label: "Other infections", items: ["Chagas disease", "Lyme disease", "Diphtheria", "Toxoplasmosis"] },
    { label: "Immune and drugs", items: ["Giant cell myocarditis", "Sarcoidosis", "Lupus", "Immune checkpoint inhibitors", "Clozapine", "Hypersensitivity reactions"] },
    { label: "Presentations", items: ["Chest pain like an acute coronary syndrome", "New heart failure", "Arrhythmia or heart block", "Cardiogenic shock", "Sudden death"] },
    { label: "Tests", items: ["ECG", "Troponin", "Echocardiogram", "Cardiac MRI", "Coronary imaging", "Endomyocardial biopsy"] },
    { label: "Management", items: ["Monitoring", "Heart failure treatment", "Exercise restriction", "Stop the culprit drug", "Immunosuppression in selected types", "Mechanical circulatory support"] },
  ],
  presentation: {
    symptoms: [
      { text: "Chest pain, sometimes sharp and worse on breathing in", node: "pain", presents: ["chest-pain", "pain-on-inspiration"] },
      { text: "Breathlessness and fatigue", node: "pump", presents: ["breathlessness", "fatigue"] },
      { text: "Palpitations, dizziness or blackouts", node: "arrhythmia", presents: ["palpitations", "blackouts-and-faints"] },
      { text: "Fever and a viral illness in the previous weeks", node: "cause", presents: ["fever"] },
    ],
    signs: [
      { text: "Tachycardia out of proportion to fever", node: "pump" },
      { text: "Third heart sound, lung crackles, raised jugular venous pressure", node: "pump" },
      { text: "Pericardial rub if the pericardium is involved", node: "pain" },
      { text: "Hypotension and cool peripheries in fulminant disease", node: "pump", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Raised troponin", node: "tests" },
      { text: "ECG: ST and T wave changes, ectopics, heart block", node: "tests" },
      { text: "Raised CRP and natriuretic peptide", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG and continuous monitoring",
        shows: {
          beginner: "The tracing is usually abnormal, and the monitor picks up dangerous rhythms early.",
          student: "Non-specific ST and T wave changes, sometimes mimicking ST elevation infarction; ventricular ectopy or tachycardia; atrioventricular block. Wide QRS complexes and new block mark higher risk.",
        },
        node: "tests",
        claims: ["CV-MYO-020"],
      },
      { test: "Troponin, CRP, FBC, U&E, natriuretic peptide", shows: "Myocyte injury, inflammation, eosinophilia in hypersensitivity, and evidence of heart failure.", node: "tests", claims: ["CV-MYO-020"] },
      { test: "Chest X-ray", shows: "Heart size and pulmonary oedema; often normal.", node: "pump", claims: ["CV-MYO-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Ventricular size and function, regional wall motion abnormalities, pericardial effusion, and exclusion of valve disease.", node: "pump", claims: ["CV-MYO-020"] },
      { test: "Coronary angiography or CT coronary angiography when an acute coronary syndrome cannot be excluded clinically", shows: "Unobstructed coronary arteries support a non-ischaemic cause.", node: "tests", claims: ["CV-MYO-020"] },
      { test: "Cardiac MRI", shows: "Myocardial oedema and late gadolinium enhancement in a non-ischaemic pattern (outer or mid wall). The main non-invasive test for the diagnosis.", node: "necrosis", claims: ["CV-MYO-020"] },
    ],
    definitive: [
      { test: "Endomyocardial biopsy in selected patients", shows: "Histological type (lymphocytic, giant cell, eosinophilic). Reserved for severe, unexplained or deteriorating disease where the result would change treatment.", node: "immune", claims: ["CV-MYO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Admit with cardiac monitoring; treat as an acute coronary syndrome until that has been reasonably excluded", claims: ["CV-MYO-001", "CV-MYO-020"] },
      { action: "Haemodynamic instability, sustained ventricular arrhythmia or high-grade block: urgent senior cardiology and critical care review", claims: ["CV-MYO-020"] },
    ],
    firstLine: [
      { action: "Supportive care; standard heart failure treatment if the ventricle is impaired", claims: ["CV-MYO-002", "CV-MYO-020"] },
      { action: "Stop any causative medicine and treat an identified underlying cause", claims: ["CV-MYO-020"] },
      { action: "Avoid strenuous exercise and competitive sport for several months, returning only after specialist review", claims: ["CV-MYO-020"] },
    ],
    definitive: [
      { action: "Follow-up with repeat imaging to confirm recovery of ventricular function and to detect cardiomyopathy", claims: ["CV-MYO-020"] },
      { action: "Immunosuppression for specific types, such as giant cell, eosinophilic, sarcoid and checkpoint-inhibitor myocarditis, under specialist direction", claims: ["CV-MYO-020"] },
    ],
    escalation: [
      { action: "Fulminant myocarditis: inotropes and transfer to a centre offering mechanical circulatory support; heart transplantation if there is no recovery", claims: ["CV-MYO-020"] },
      { action: "Persistent arrhythmia risk or heart block after the acute phase: assessment for a pacemaker or implantable defibrillator", claims: ["CV-MYO-020"] },
    ],
  },
  reasoning: [
    { answer: "Heart muscle cells contract as one coordinated unit and are not replaced when lost." },
    { answer: "A virus or other trigger injures myocytes, and the immune response adds inflammation and further damage." },
    { answer: "Contraction weakens, the electrical system becomes unstable, and healing leaves scar; a minority go on to dilated cardiomyopathy." },
    { answer: "A young person with chest pain, breathlessness or palpitations, raised troponin and a recent viral illness." },
    { answer: "Acute coronary syndrome, pericarditis, pulmonary embolism, takotsubo cardiomyopathy, aortic dissection, sepsis-related cardiac dysfunction." },
    { answer: "Syncope, sustained arrhythmia, heart block, hypotension or rapidly worsening heart failure." },
    { answer: "Exclude coronary occlusion, monitor for arrhythmia, support the circulation while inflammation settles, and rest the heart." },
    { answer: "Haemodynamic state, ventricular function, rhythm, the likely cause and whether the patient is improving or deteriorating." },
  ],
  twist: {
    change: "The patient is instead a 58-year-old woman three weeks into immune checkpoint inhibitor treatment for melanoma, with the same troponin rise, new heart block and drooping eyelids.",
    consequence: "This is immune-mediated myocarditis from her cancer treatment, which can be rapidly fatal and may come with myositis or a myasthenia-like illness. The cancer medicine is withheld and high-dose corticosteroids are started urgently with oncology and cardiology, which is the opposite of waiting for a viral illness to settle.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why troponin is raised in myocarditis even though the coronary arteries are normal.",
      prompt: "What does troponin measure?",
      keyPoints: ["Troponin is an intracellular myocyte protein", "Released by any myocyte necrosis", "Viral and immune injury kill myocytes", "It indicates injury, not its cause"],
      model: "Troponin is part of the contractile apparatus inside myocytes and reaches the blood only when the cell membrane is breached. In myocarditis, viral lysis and immune-mediated injury cause necrosis, so troponin is released although coronary flow is normal. A raised troponin shows myocardial injury; the history, ECG and imaging decide the cause.",
      rule: "Troponin says injury, not infarction.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old footballer collapses during training. He had a flu-like illness two weeks ago and has felt his heart racing on exertion since. After resuscitation his echocardiogram shows a mildly dilated, globally impaired left ventricle.",
      prompt: "What is the likely underlying diagnosis and what advice follows for him?",
      keyPoints: ["Recent viral illness", "Ventricular arrhythmia on exertion", "Impaired ventricle in a young person", "Myocarditis: no strenuous exercise during recovery"],
      model: "Myocarditis complicated by a ventricular arrhythmia. Inflamed and scarred myocardium is arrhythmogenic and exertion increases the risk. He needs monitoring, cardiac MRI and specialist follow-up, and should not return to sport until cleared after several months.",
      answerLabel: "Myocarditis",
      rule: "Viral illness, then collapse on exertion: myocarditis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 28-year-old woman has chest pain, a raised troponin and a normal CT coronary angiogram. Echocardiography shows mild global impairment.",
      lead: "Which investigation is most useful to support a diagnosis of myocarditis?",
      options: [
        { text: "Cardiac MRI", why: "Correct. It shows oedema and a non-ischaemic pattern of late gadolinium enhancement." },
        { text: "Exercise ECG", why: "Unhelpful, and exertion is unsafe in suspected myocarditis.", errorType: "application" },
        { text: "Viral throat swab", why: "Finding a virus in the throat does not show that it is in the heart.", errorType: "mechanism" },
        { text: "Endomyocardial biopsy", why: "Definitive but invasive; reserved for severe or deteriorating cases.", errorType: "sequencing" },
        { text: "Repeat troponin alone", why: "Confirms injury but not its cause.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Cardiac MRI characterises the tissue: the distribution of oedema and scar separates myocarditis from infarction.",
      rule: "Suspected myocarditis with clear coronaries: cardiac MRI.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 22-year-old man has chest pain a week after a viral illness. Which finding most favours myocarditis over uncomplicated acute pericarditis?",
      lead: "Choose one.",
      options: [
        { text: "A markedly raised troponin with reduced left ventricular function", why: "Correct. Significant myocyte injury and impaired contraction indicate that the muscle is involved." },
        { text: "Pain eased by sitting forward", why: "Typical of pericarditis.", errorType: "discrimination" },
        { text: "A pericardial friction rub", why: "A sign of pericardial inflammation.", errorType: "discrimination" },
        { text: "Widespread saddle-shaped ST elevation with PR depression", why: "The classic ECG of pericarditis.", errorType: "reading" },
        { text: "A small pericardial effusion", why: "Supports pericarditis; not specific to muscle involvement.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The two overlap (myopericarditis), but substantial troponin release and ventricular dysfunction mean the myocardium is inflamed, which changes monitoring and exercise advice.",
      rule: "Troponin up and the ventricle down: the muscle is involved.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old man with confirmed viral myocarditis is well, in sinus rhythm, with a mildly reduced ejection fraction. He is a keen marathon runner and asks when he can train.",
      lead: "What is the best advice?",
      options: [
        { text: "Avoid strenuous exercise for several months and return only after specialist review", why: "Correct. Exertion during active inflammation increases arrhythmic risk." },
        { text: "Resume full training once the chest pain has gone", why: "Symptoms resolve before inflammation does.", errorType: "threshold" },
        { text: "Resume training now but stop if palpitations occur", why: "The first sign of trouble may be a cardiac arrest.", errorType: "application" },
        { text: "Never exercise again", why: "Most people recover and return to activity after assessment.", errorType: "knowledge" },
        { text: "Train as normal while taking a non-steroidal anti-inflammatory drug", why: "This does not make exercise safe.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "A period of exercise restriction followed by reassessment of symptoms, rhythm and ventricular function is standard teaching.",
      rule: "Myocarditis: rest from sport, then reassess.",
    },
  },
  levels: {
    "Viral infection, autoimmune disease or a drug": { beginner: "A virus, the immune system or a medicine" },
    "Direct injury to heart muscle cells": { beginner: "Heart muscle cells are damaged" },
    "Immune cells infiltrate the myocardium": { beginner: "The immune system inflames the heart muscle" },
    "Myocyte death, oedema and patchy scarring": { beginner: "Patches of muscle swell, die and scar" },
    "Chest pain, palpitations and breathlessness after a viral illness": { beginner: "Chest pain, a racing heart and breathlessness" },
    "Raised troponin and non-specific ECG changes": { beginner: "Blood test and heart tracing are abnormal" },
    "Impaired contraction: signs of heart failure": { beginner: "The heart pumps weakly" },
    "Ventricular arrhythmia, heart block and sudden death": { beginner: "Dangerous heart rhythms" },
    "Dilated cardiomyopathy": { beginner: "The heart stays stretched and weak" },
  },
  enquiry: {
    opening: "Two people catch the same virus. One has a week of aches; the other needs a heart transplant.",
    questions: [
      {
        question: "Why do most people with viral myocarditis recover while a few progress to dilated cardiomyopathy?",
        status: "unknown",
        answer: {
          beginner: "We do not fully know. It may depend on whether the body clears the virus, on whether the immune system keeps attacking the heart afterwards, and on the genes a person carries.",
          student: "Proposed explanations are persistence of viral genome in the myocardium, an autoimmune response that continues after viral clearance, and inherited susceptibility, including variants in genes linked to cardiomyopathy. These are not mutually exclusive.",
          advanced: "Viral genome is also found in hearts without myocarditis, so its presence does not prove it is driving disease, and autoantibodies to cardiac proteins are found in people who recover. Whether an episode of myocarditis can unmask a genetic cardiomyopathy is an active question.",
        },
        discriminate: "If persistence drives progression, antiviral treatment should help those with detectable genome; if autoimmunity does, immunosuppression should help those without it.",
        limits: "Biopsy samples a tiny part of a patchy disease, and most patients are never biopsied.",
        claims: ["CV-MYO-010"],
      },
      {
        question: "Should lymphocytic viral myocarditis be treated with immunosuppression?",
        status: "debated",
        answer: {
          beginner: "Damping the immune system might limit the damage it does, but it might also let the virus do more. It is not routine.",
          student: "Routine immunosuppression is not standard for presumed viral myocarditis. It is used for specific types such as giant cell, eosinophilic and checkpoint-inhibitor myocarditis.",
          advanced: "The case for it is stronger when biopsy shows inflammation without detectable virus, but this depends on biopsy, which is done rarely.",
        },
        discriminate: "Trials stratified by histology and by the presence of viral genome.",
        limits: "Described in outline only; no trial results are quoted here.",
        claims: ["CV-MYO-010"],
      },
    ],
  },
  sources: [S.ng106, S.cksChestPain, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-MYO-010", text: "Definition and causes of myocarditis; direct viral injury followed by immune-mediated injury; patchy non-ischaemic distribution of necrosis and scar; troponin as a marker of myocyte injury; non-specific ECG changes; presentations from chest pain to cardiogenic shock; arrhythmia and sudden death; progression to dilated cardiomyopathy; distinction from pericarditis; fulminant and specific histological types; hypotheses for progression. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-MYO-001", text: "Chest pain causes: cardiac (ACS, stable angina, dissection, pericarditis, tamponade, myocarditis, heart failure, arrhythmia), respiratory (PE, pneumothorax, pneumonia, asthma, effusion), gastrointestinal (pancreatitis, oesophageal rupture, peptic ulcer, reflux, spasm), musculoskeletal, herpes zoster, cancer and non-specific pain (about 16% in primary care). Emergency admission for RR over 30, HR over 130, systolic under 90 or diastolic under 60 mmHg, SpO2 under 92% or cyanosis, altered consciousness or temperature over 38.5 C, and for suspected ACS with current pain, complications, or pain in the last 12 hours with an abnormal or unavailable ECG. Same-day assessment for suspected ACS with pain in the last 12 hours and a normal ECG, or pain 12 to 72 hours ago, without complications; urgent (within 2 weeks) for pain over 72 hours ago without complications, such as a rapid access chest pain clinic; routine referral for unexplained or persistent pain.", source: "nice-cks-chest-pain", locator: "Summary", review: "unreviewed" },
    { id: "CV-MYO-002", text: "HFrEF: offer ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor; consider switching ACE inhibitor to ARNI if symptomatic on maximum tolerated doses; ivabradine per TA267; hydralazine with nitrate if ACE inhibitors, ARNIs and ARBs not tolerated; digoxin if worsening despite optimised treatment; avoid verapamil, diltiazem and short-acting dihydropyridines. HFpEF: consider MRA and SGLT2 inhibitor.", source: "nice-ng106", locator: "Recommendations 1.4.1, 1.4.2, 1.4.8 to 1.4.12, 1.5.5", review: "unreviewed" },
    { id: "CV-MYO-020", text: "ECG with monitoring, troponin and other bloods, chest X-ray; echocardiography; coronary imaging to exclude an acute coronary syndrome; cardiac MRI as the main non-invasive diagnostic test; endomyocardial biopsy in selected cases; admission and monitoring; supportive care and heart failure treatment; stopping a causative medicine; avoiding strenuous exercise for several months; follow-up imaging; immunosuppression for specific types; mechanical circulatory support and transplantation; device assessment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
