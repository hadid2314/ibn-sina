import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hereditary haemochromatosis (HFE-related). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management have not been checked against guidance.
 */
export const haemochromatosis: TopicPage = {
  slug: "haemochromatosis",
  vignette: {
    text:
      "A 52-year-old man of Irish descent has felt exhausted for two years. The knuckles of his index and middle fingers ache and are swollen, and he has lost interest in sex. His wife remarks that he looks tanned although it is February. His GP finds a mildly raised alanine aminotransferase and a new HbA1c in the diabetic range. His brother was treated for 'too much iron'.",
    question: "What links tiredness, sore knuckles, a tan in winter, diabetes and abnormal liver tests?",
    reveal:
      "Hereditary haemochromatosis. A faulty HFE gene leaves the body unable to turn down iron absorption, and iron builds up over decades in the liver, pancreas, joints, pituitary and skin. Transferrin saturation and ferritin are raised and genetic testing shows two copies of the C282Y variant. Regular venesection removes the iron, and his siblings and children should be offered testing.",
  },
  summary: {
    beginner:
      "The body has no way of getting rid of spare iron, so it controls how much it takes in from food. In haemochromatosis an inherited fault leaves that control switched off. Iron collects slowly in the liver, pancreas, heart and joints and damages them. Removing blood regularly, as a blood donor does, takes the iron out.",
    student:
      "Hereditary haemochromatosis is an autosomal recessive disorder, most often homozygosity for the C282Y variant of HFE, common in people of northern European and especially Irish ancestry. Low hepcidin leads to unregulated intestinal iron absorption. Penetrance is incomplete, and women present later because of menstrual losses. Features: fatigue, arthropathy of the second and third metacarpophalangeal joints, skin bronzing, diabetes, hypogonadism, cardiomyopathy, and cirrhosis with a risk of hepatocellular carcinoma. Raised transferrin saturation is the earliest test, then ferritin, then HFE genotyping. Treatment is venesection; offer testing to first-degree relatives.",
    advanced:
      "Ferritin is also an acute phase protein, raised by alcohol, fatty liver and inflammation, so a high ferritin with normal transferrin saturation is seldom haemochromatosis. Many C282Y homozygotes never develop organ damage; alcohol, obesity and male sex push expression upwards. Compound heterozygosity (C282Y with H63D) rarely causes significant overload without another liver insult. Rarer forms involve hemojuvelin, hepcidin, transferrin receptor 2 and ferroportin genes.",
  },
  normal: {
    beginner: "Iron is absorbed in the first part of the small bowel. A liver hormone called hepcidin acts as the brake: when stores are full, hepcidin rises and less iron gets in.",
    student:
      "Total body iron is regulated only at absorption. Hepcidin binds ferroportin on enterocytes and macrophages and causes its breakdown, trapping iron in those cells. Iron travels on transferrin and is stored as ferritin.",
    advanced: "HFE, with transferrin receptor 2 and hemojuvelin, forms part of the hepatocyte sensor that raises hepcidin transcription when transferrin saturation is high.",
  },
  keyPoints: [
    "Autosomal recessive; C282Y homozygosity in HFE is the usual genotype.",
    "Transferrin saturation rises first; ferritin tracks the size of the stores.",
    "Arthropathy of the second and third metacarpophalangeal joints is characteristic.",
    "Venesection treats it; cirrhosis and joint damage do not reverse.",
    "Offer testing to first-degree relatives.",
  ],
  mechanism: [
    {
      id: "hfe",
      kind: "trigger",
      label: "Two faulty copies of HFE (C282Y)",
      why: {
        beginner: "One altered gene from each parent. Carriers with one copy stay well.",
        student: "Autosomal recessive; the altered HFE protein cannot signal iron status to the hepatocyte.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "hepcidin",
      kind: "process",
      label: "Hepcidin stays inappropriately low",
      from: [{ id: "hfe", verb: "blinds the iron sensor, so", type: "causes" }],
      why: {
        beginner: "The liver does not notice that iron stores are full, so it never applies the brake.",
        student: "Without HFE signalling, hepcidin transcription fails to rise as iron accumulates.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "absorb",
      kind: "process",
      label: "Unchecked iron absorption from the duodenum",
      from: [{ id: "hepcidin", verb: "leaves ferroportin open, allowing", type: "causes" }],
      predict: "Iron pours into plasma faster than it is used. What happens to the carrier protein, transferrin?",
      why: {
        beginner: "The gut keeps passing iron into the blood, a little extra every day for decades.",
        student: "Ferroportin is not degraded, so enterocytes and macrophages export iron freely into plasma.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "tsat",
      kind: "lab",
      label: "Raised transferrin saturation, then raised ferritin",
      from: [{ id: "absorb", verb: "fills transferrin, shown as", type: "reveals" }],
      why: {
        beginner: "The iron carrier in the blood becomes full, which is the earliest sign on a blood test. The storage marker rises later.",
        student: "Transferrin saturation rises early; ferritin rises as stores expand. Once transferrin is saturated, non-transferrin-bound iron appears and is taken up avidly by parenchymal cells.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "deposit",
      kind: "process",
      label: "Iron deposited in parenchymal cells",
      from: [{ id: "absorb", verb: "over decades causes", type: "causes" }],
      why: {
        beginner: "Spare iron settles in organs and acts like rust, slowly injuring cells.",
        student: "Free iron generates reactive oxygen species, causing cell injury and fibrosis in liver, pancreas, heart, pituitary, joints and skin.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "liver",
      kind: "complication",
      label: "Liver fibrosis, cirrhosis and hepatocellular carcinoma",
      from: [{ id: "deposit", verb: "in hepatocytes leads to", type: "risk" }],
      why: {
        beginner: "The liver stores most of the iron, so it scars first. Alcohol speeds this up.",
        student: "Progressive periportal fibrosis to cirrhosis; the risk of hepatocellular carcinoma is high once cirrhosis is established and remains after iron removal.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "endocrine",
      kind: "complication",
      label: "Diabetes and hypogonadism",
      from: [{ id: "deposit", verb: "in the pancreas and pituitary causes", type: "causes" }],
      why: {
        beginner: "Iron harms the cells that make insulin and the gland that drives the sex hormones.",
        student: "Beta cell loss with insulin resistance from liver disease gives diabetes; gonadotroph damage gives hypogonadotrophic hypogonadism.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "joints",
      kind: "symptom",
      label: "Fatigue and painful knuckles",
      from: [{ id: "deposit", verb: "in joints and other tissues is felt as", type: "causes" }],
      why: {
        beginner: "Tiredness and aching hands are often the first complaints, years before anything else.",
        student: "Arthropathy typically affects the second and third metacarpophalangeal joints, with hook-like osteophytes and chondrocalcinosis on X-ray.",
      },
      claims: ["EN-HH-010"],
    },
    {
      id: "skinheart",
      kind: "sign",
      label: "Bronzed skin; cardiomyopathy",
      from: [{ id: "deposit", verb: "in skin and heart muscle gives", type: "causes" }],
      why: {
        beginner: "The skin darkens to a slate or bronze colour, and a heart loaded with iron can weaken or beat irregularly.",
        student: "Pigmentation is mainly increased melanin. Cardiac iron causes dilated or restrictive cardiomyopathy and arrhythmia.",
      },
      claims: ["EN-HH-010"],
    },
  ],
  mindMap: [
    { label: "Organs affected", items: ["Liver", "Pancreas", "Heart", "Pituitary", "Joints", "Skin"] },
    { label: "Tests", items: ["Transferrin saturation", "Ferritin", "HFE genotype", "Liver function tests", "Fibrosis assessment", "MRI for liver iron"] },
    { label: "Other causes of high ferritin", items: ["Alcohol", "Fatty liver disease", "Inflammation and infection", "Malignancy", "Repeated transfusion"] },
    { label: "Treatment", items: ["Venesection", "Limit alcohol", "No iron or vitamin C supplements", "Family testing", "Liver cancer surveillance in cirrhosis"] },
    { label: "Reversibility", items: ["Skin colour and liver tests improve", "Heart function may improve", "Cirrhosis does not reverse", "Joint damage does not reverse"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fatigue and weakness", node: "joints", presents: ["fatigue"] },
      { text: "Pain and stiffness in the knuckles of the index and middle fingers", node: "joints", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Loss of libido, erectile dysfunction or absent periods", node: "endocrine", presents: ["sexual-dysfunction", "amenorrhoea"] },
      { text: "Thirst and passing more urine from diabetes", node: "endocrine", presents: ["polydipsia-thirst"] },
      { text: "Breathlessness or palpitations from heart involvement", node: "skinheart", presents: ["breathlessness", "palpitations"] },
    ],
    signs: [
      { text: "Bronze or slate-grey skin", node: "skinheart" },
      { text: "Hepatomegaly; later signs of chronic liver disease", node: "liver", presents: ["organomegaly"] },
      { text: "Testicular atrophy and loss of body hair", node: "endocrine" },
    ],
    labs: [
      { text: "Raised transferrin saturation and ferritin", node: "tsat" },
      { text: "Mildly raised transaminases", node: "liver" },
      { text: "Raised glucose or HbA1c; low testosterone with low or normal gonadotrophins", node: "endocrine" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Transferrin saturation and serum ferritin",
        shows: {
          beginner: "How full the iron carrier is and how big the iron stores are. Both are high.",
          student: "A raised transferrin saturation with a raised ferritin suggests iron overload. A high ferritin with normal saturation points to alcohol, fatty liver or inflammation instead.",
        },
        node: "tsat",
        claims: ["EN-HH-020"],
      },
      { test: "Liver function tests, glucose or HbA1c, full blood count", shows: "Liver injury and diabetes, and the haemoglobin needed to venesect safely.", node: "liver", claims: ["EN-HH-020"] },
    ],
    confirmatory: [
      { test: "HFE genotyping", shows: "C282Y homozygosity confirms the diagnosis when iron indices are raised.", node: "hfe", claims: ["EN-HH-020"] },
    ],
    definitive: [
      { test: "Assessment of liver fibrosis (elastography; biopsy in selected cases) and MRI quantification of liver iron", shows: "Whether cirrhosis is present, which sets the need for liver cancer surveillance, and how much iron the liver holds.", node: "liver", claims: ["EN-HH-020"] },
      { test: "ECG and echocardiogram, testosterone and gonadotrophins when symptoms suggest", shows: "Cardiac and pituitary involvement.", node: "endocrine", claims: ["EN-HH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to a hepatology or haematology service once iron overload with a causative genotype is confirmed", claims: ["EN-HH-020"] },
    ],
    firstLine: [
      { action: "Venesection: regular removal of a unit of blood (often weekly at first) until ferritin and transferrin saturation fall to target, checking haemoglobin before each session", claims: ["EN-HH-020"] },
      { action: "Advice: limit alcohol, do not take iron or vitamin C supplements, avoid raw shellfish; a normal diet is otherwise fine", claims: ["EN-HH-020"] },
    ],
    definitive: [
      { action: "Lifelong maintenance venesection a few times a year, guided by ferritin; suitable people may be able to give through the blood donor service", claims: ["EN-HH-020"] },
      { action: "Offer iron studies and HFE testing to adult first-degree relatives", claims: ["EN-HH-020"] },
    ],
    escalation: [
      { action: "Cirrhosis: six-monthly ultrasound surveillance for hepatocellular carcinoma and standard cirrhosis care; transplant assessment for decompensation", claims: ["EN-HH-020"] },
      { action: "Iron chelation if venesection is not possible (for example anaemia or poor venous access); treat diabetes, hypogonadism, heart failure and arthropathy on their own merits", claims: ["EN-HH-020"] },
    ],
  },
  reasoning: [
    { answer: "Body iron is controlled only at absorption, by hepcidin closing the ferroportin gate." },
    { answer: "Faulty HFE keeps hepcidin low, so absorption continues however full the stores are." },
    { answer: "Iron accumulates over decades and injures liver, pancreas, pituitary, heart, joints and skin." },
    { answer: "Fatigue, arthropathy of the index and middle knuckles, bronzing, diabetes, low libido and abnormal liver tests in middle age." },
    { answer: "Alcohol-related and fatty liver disease, inflammation, transfusional iron overload, other causes of cirrhosis, rheumatoid arthritis." },
    { answer: "Cirrhosis with a new liver lesion, heart failure or arrhythmia, and decompensated liver disease." },
    { answer: "Remove iron by venesection, protect the liver, treat organ damage and find affected relatives." },
    { answer: "Established cirrhosis adds cancer surveillance for life; anaemia or heart disease may rule out venesection." },
  ],
  twist: {
    change: "The same symptoms and a ferritin just as high are found in a man who drinks heavily, but his transferrin saturation is normal.",
    consequence: "Iron overload is unlikely: ferritin is raised by alcohol and liver inflammation. The priority is the alcohol history and assessment for alcohol-related liver disease, not venesection or genotyping.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a fault in HFE leads to iron accumulation.",
      prompt: "Which hormone is missing its signal, and what does it normally do?",
      keyPoints: ["HFE is part of the hepatocyte iron sensor", "Hepcidin stays low", "Ferroportin is not degraded", "Duodenal absorption and macrophage release continue", "No physiological route of iron excretion"],
      model: "HFE helps the hepatocyte sense transferrin saturation and raise hepcidin. With faulty HFE, hepcidin stays low, ferroportin remains on enterocytes and macrophages, and iron keeps entering plasma. Because the body cannot excrete iron, the excess accumulates in tissues.",
      rule: "No hepcidin brake, no way out for iron.",
    },
    q2: {
      kind: "recognition",
      stem: "A 48-year-old man has type 2 diabetes diagnosed last year, aching second and third metacarpophalangeal joints, low testosterone and mildly raised transaminases.",
      prompt: "Which single diagnosis ties these together, and which blood test would you request first?",
      keyPoints: ["Diabetes", "Characteristic arthropathy", "Hypogonadism", "Abnormal liver tests", "Transferrin saturation and ferritin"],
      model: "Hereditary haemochromatosis. Request transferrin saturation and ferritin; if both are raised, send HFE genotyping.",
      answerLabel: "Haemochromatosis",
      rule: "Liver, sugar, joints and gonads together: check iron.",
    },
    q3: {
      kind: "investigation",
      stem: "A 40-year-old woman is tested because her brother has haemochromatosis. She is well.",
      lead: "Which result is the earliest biochemical sign of the condition?",
      options: [
        { text: "Raised transferrin saturation", why: "Correct. Transferrin fills before the stores expand." },
        { text: "Raised ferritin", why: "Rises later as stores build, and is raised by many other conditions.", errorType: "sequencing" },
        { text: "Raised haemoglobin", why: "Iron overload does not cause polycythaemia.", errorType: "mechanism" },
        { text: "Low total iron binding capacity alone", why: "It may be low, but saturation is the screening measure.", errorType: "knowledge" },
        { text: "Raised alanine aminotransferase", why: "A late and non-specific sign of liver injury.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Transferrin saturation is the most sensitive early marker; ferritin reflects the size of the stores and guides treatment.",
      rule: "Saturation first, ferritin for the burden.",
    },
    q4: {
      kind: "management",
      stem: "A 55-year-old man has confirmed C282Y homozygous haemochromatosis with a high ferritin, normal haemoglobin and no cirrhosis.",
      lead: "What is the first-line treatment?",
      options: [
        { text: "Regular venesection", why: "Correct. Each unit of blood removes iron in haemoglobin and the marrow draws on stores to replace it." },
        { text: "Iron chelation with desferrioxamine", why: "Reserved for people who cannot be venesected.", errorType: "sequencing" },
        { text: "A strict low-iron diet alone", why: "Diet cannot remove established stores.", errorType: "application" },
        { text: "A proton pump inhibitor alone", why: "May reduce absorption slightly but does not replace venesection.", errorType: "knowledge" },
        { text: "Watch and repeat ferritin in a year", why: "Delay allows further organ damage when overload is established.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Venesection is simple, cheap and effective. Induction continues until iron indices reach target, followed by maintenance for life.",
      rule: "Too much iron, healthy marrow: take blood.",
    },
    q5: {
      kind: "discrimination",
      stem: "After two years of successful venesection a man with haemochromatosis asks which of his problems will not get better.",
      lead: "Which is least likely to improve?",
      options: [
        { text: "Arthropathy of the hands", why: "Correct. Joint damage usually persists or progresses despite iron removal." },
        { text: "Skin pigmentation", why: "Usually fades with treatment.", errorType: "knowledge" },
        { text: "Fatigue", why: "Often improves.", errorType: "knowledge" },
        { text: "Raised transaminases", why: "Usually settle as liver iron falls.", errorType: "knowledge" },
        { text: "Cardiac function", why: "Cardiomyopathy can improve with iron removal.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Arthropathy and established cirrhosis do not reverse, and hypogonadism and diabetes often persist. This is the argument for finding the condition early.",
      rule: "Joints and cirrhosis stay; skin and liver tests recover.",
    },
  },
  levels: {
    "Two faulty copies of HFE (C282Y)": { beginner: "A faulty gene from each parent" },
    "Hepcidin stays inappropriately low": { beginner: "The iron brake is off" },
    "Unchecked iron absorption from the duodenum": { beginner: "The gut keeps taking in iron" },
    "Raised transferrin saturation, then raised ferritin": { beginner: "Blood tests show too much iron" },
    "Iron deposited in parenchymal cells": { beginner: "Iron settles in the organs" },
    "Liver fibrosis, cirrhosis and hepatocellular carcinoma": { beginner: "Liver scarring and cancer risk" },
    "Diabetes and hypogonadism": { beginner: "Diabetes and low sex hormones" },
    "Fatigue and painful knuckles": { beginner: "Tired, with sore knuckles" },
    "Bronzed skin; cardiomyopathy": { beginner: "Bronze skin and a weak heart" },
  },
  enquiry: {
    opening: "The C282Y variant is among the commonest inherited variants in people of northern European descent, yet most people who carry two copies never become ill.",
    questions: [
      {
        question: "Why do only some C282Y homozygotes develop organ damage?",
        status: "emerging",
        answer: {
          beginner: "The gene loads the dice but other things decide the outcome: being male, drinking alcohol and carrying extra weight all make harm more likely, and periods protect women for decades.",
          student: "Penetrance is incomplete. Biochemical iron overload is common in homozygotes but clinical disease is less so, more frequent in men, and promoted by alcohol, obesity and coexisting liver disease. Menstruation and pregnancy delay loading in women.",
          advanced: "Modifier genes affecting hepcidin regulation are suspected, and estimates of penetrance vary widely with how disease is defined and which population is studied. This uncertainty is central to the argument about population screening.",
        },
        discriminate: "Following large numbers of homozygotes identified by genotype, not by symptoms, shows the true rate of disease.",
        limits: "Clinic-based series overestimate penetrance because they start from people who are already ill.",
        claims: ["EN-HH-010"],
      },
      {
        question: "Should everyone be screened for haemochromatosis?",
        status: "debated",
        answer: {
          beginner: "The test is easy and the treatment is simple, but many people with the gene would never have become ill, so testing everyone could worry people needlessly.",
          student: "The case for screening is a common, treatable condition with a long silent phase. The case against is incomplete penetrance and uncertainty about who benefits. Testing relatives of affected people and people with suggestive symptoms or liver tests is accepted practice.",
        },
        discriminate: "Evidence that treating symptom-free homozygotes with mildly raised ferritin prevents organ damage would shift the balance.",
        limits: "There are no large trials of population screening with clinical outcomes.",
        claims: ["EN-HH-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-HH-010", text: "HFE and hepcidin regulation of iron absorption, autosomal recessive inheritance and incomplete penetrance, the sequence of rising transferrin saturation then ferritin, parenchymal iron deposition and its effects on liver, pancreas, pituitary, heart, joints and skin, and which features reverse with iron removal. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-HH-020", text: "Transferrin saturation and ferritin as first tests, HFE genotyping, assessment of fibrosis and organ involvement, venesection for induction and maintenance, lifestyle advice, testing of first-degree relatives, hepatocellular carcinoma surveillance in cirrhosis, and chelation when venesection is not possible. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
