import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Urinary tract infection, centred on lower urinary tract infection (cystitis) across the age groups.
 * Teaching draft, not clinically reviewed. Pyelonephritis has its own page.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const urinaryTractInfection: TopicPage = {
  slug: "urinary-tract-infection",
  vignette: {
    text:
      "A 24-year-old woman has had two days of stinging when she passes urine, needing to go every half hour and passing only small amounts each time. Her urine is cloudy and smells strong, and she has an ache low in her abdomen. She has no fever, loin pain, vaginal discharge or itching, and she is not pregnant. Urine dipstick is positive for nitrite and leucocytes.",
    question: "Why does she need to go so often when there is so little urine to pass, and where do the nitrites come from?",
    reveal:
      "Uncomplicated lower urinary tract infection (cystitis). Bacteria from her own bowel, most often Escherichia coli, have climbed the short female urethra and multiplied in the bladder. The inflamed bladder lining signals fullness at small volumes and stings on contact with urine; the bacteria convert dietary nitrate in the urine to nitrite. With typical symptoms and no features of upper tract infection she can be treated with a short course of nitrofurantoin or trimethoprim, with advice to return if she develops fever or loin pain.",
  },
  summary: {
    beginner:
      "A urinary tract infection (UTI) is an infection of the bladder, and sometimes the kidneys, usually caused by bacteria from the bowel. It makes passing urine sting and makes you need to go often and urgently. It is very common in women. A short course of antibiotics usually clears it. Fever, back pain or feeling very unwell suggest the infection has reached the kidneys, which is more serious.",
    student:
      "Lower UTI (cystitis) presents with dysuria, frequency, urgency, suprapubic pain, new nocturia and cloudy or bloodstained urine; Escherichia coli causes most cases. Uncomplicated infection in a non-pregnant woman is diagnosed clinically, supported by dipstick (nitrite, leucocytes, blood), and treated with a short course of nitrofurantoin or trimethoprim. Send a midstream urine (MSU) for culture in pregnancy, men, children, people over 65, those with catheters, recurrent or persistent infection, treatment failure and visible haematuria. Dipsticks are unreliable in older adults and should not be used in catheterised patients; asymptomatic bacteriuria is treated only in pregnancy. Men, pregnant women and children are treated as complicated, with longer courses and a lower threshold for investigation. Fever, loin pain or systemic illness indicate pyelonephritis. Recurrent UTI is managed with behavioural advice, vaginal oestrogen after the menopause and, if needed, prophylaxis.",
    advanced:
      "Uropathogenic E. coli adhere through type 1 fimbriae, invade superficial bladder cells and can persist as intracellular communities, which may explain same-strain recurrence after apparently successful treatment. The idea of sterile urine is giving way to evidence of a resident urinary microbiome, so 'bacteria present' and 'infection' are not the same; this is clearest in older adults, in whom bacteriuria is common and treating it without symptoms causes harm without benefit.",
  },
  normal: {
    beginner:
      "Urine is made in the kidneys and stored in the bladder. Regular, complete emptying flushes out any bacteria that find their way in through the urethra.",
    student:
      "Defences: flushing by voiding, complete emptying, urinary acidity and high osmolality, the mucin layer and antimicrobial peptides of the urothelium, uromodulin, and in women a lactobacillus-dominated vaginal flora that limits colonisation by bowel organisms.",
    advanced:
      "Oestrogen maintains vaginal glycogen and lactobacilli; after the menopause vaginal pH rises and bowel organisms colonise the introitus more readily.",
  },
  keyPoints: [
    "Dysuria, frequency and urgency without vaginal discharge: cystitis is very likely.",
    "Non-pregnant women: short course of nitrofurantoin or trimethoprim.",
    "Culture in men, pregnancy, children, over 65s, catheters, recurrence and treatment failure.",
    "Do not dipstick catheter urine, and do not treat asymptomatic bacteriuria except in pregnancy.",
    "Fever or loin pain means pyelonephritis; an infant with unexplained fever needs a urine sample.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Bowel bacteria colonise the urethral opening",
      why: {
        beginner: "Bacteria from the gut live on the skin nearby and reach the opening of the urethra.",
        student: "Helped by a short female urethra, sexual intercourse, spermicides, the menopause, pregnancy, diabetes, catheters, incomplete emptying, stones and constipation in children.",
      },
      claims: ["KID-UTI-010"],
    },
    {
      id: "ascend",
      kind: "process",
      label: "Bacteria ascend the urethra and adhere to the bladder",
      from: [{ id: "risk", verb: "allows", type: "causes" }],
      why: {
        beginner: "The bacteria travel up into the bladder and cling to its lining so that they are not washed out.",
        student: "Type 1 fimbriae bind uroplakins on superficial bladder cells; infrequent or incomplete voiding gives time to multiply.",
      },
      claims: ["KID-UTI-010"],
    },
    {
      id: "cystitis",
      kind: "process",
      label: "Inflammation of the bladder lining",
      from: [{ id: "ascend", verb: "provokes", type: "causes" }],
      predict: "The bladder's stretch-sensing nerves sit in an inflamed, swollen wall. How will that change the sensation of filling?",
      why: {
        beginner: "The body sends white cells to fight the bacteria, and the bladder lining becomes red, swollen and sore.",
        student: "Urothelial cytokine release recruits neutrophils; the mucosa becomes oedematous and hyperaemic and sensory afferents are sensitised.",
      },
      claims: ["KID-UTI-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Dysuria, frequency, urgency, suprapubic pain",
      from: [{ id: "cystitis", verb: "sensitises bladder and urethral nerves, causing", type: "causes" }],
      why: "The irritated bladder signals fullness at small volumes and contracts early; urine passing over the inflamed urethra stings. Mucosal bleeding can make the urine pink.",
      claims: ["KID-UTI-010"],
    },
    {
      id: "dipstick",
      kind: "lab",
      label: "Nitrite and leucocyte esterase on dipstick",
      from: [{ id: "cystitis", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A test strip detects a chemical made by the bacteria and an enzyme from the white cells.",
        student: "Many Gram-negative organisms reduce nitrate to nitrite, which is specific but needs time in the bladder; leucocyte esterase reflects pyuria. Some organisms, such as enterococci, do not produce nitrite.",
      },
      claims: ["KID-UTI-010"],
    },
    {
      id: "culture",
      kind: "lab",
      label: "Bacterial growth on urine culture",
      from: [{ id: "ascend", verb: "is confirmed by", type: "reveals" }],
      why: "Culture identifies the organism and its antibiotic sensitivities. A mixed growth suggests contamination, and bacteria without symptoms is colonisation, not infection.",
      claims: ["KID-UTI-010"],
    },
    {
      id: "upper",
      kind: "complication",
      label: "Pyelonephritis and urosepsis",
      from: [{ id: "ascend", verb: "if bacteria climb the ureter leads to", type: "risk" }],
      why: {
        beginner: "If the bacteria travel on up to the kidney, the person gets a fever, back pain and can become seriously ill.",
        student: "Ascent to the renal pelvis and parenchyma causes fever, rigors and loin pain and can progress to sepsis; more likely with obstruction, reflux, pregnancy, diabetes and catheters.",
      },
      claims: ["KID-UTI-010"],
    },
    {
      id: "recurrent",
      kind: "complication",
      label: "Recurrent infection; renal scarring in children",
      from: [{ id: "cystitis", verb: "may be followed by", type: "risk" }],
      why: "Recurrence reflects reinfection from the bowel reservoir or persistence in the bladder wall. In young children with vesicoureteric reflux, repeated upper tract infection can scar the growing kidney.",
      claims: ["KID-UTI-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Escherichia coli", "Staphylococcus saprophyticus", "Klebsiella", "Proteus", "Enterococcus", "Pseudomonas (catheters)"] },
    { label: "Higher-risk groups", items: ["Pregnancy", "Men", "Children", "Older adults", "Catheter", "Diabetes", "Immunosuppression", "Structural abnormality"] },
    { label: "Send a culture", items: ["Pregnant", "Male", "Child", "Over 65", "Catheterised", "Recurrent or persistent", "Treatment failure", "Visible haematuria"] },
    { label: "Mimics", items: ["Vaginitis", "Sexually transmitted infection", "Urethral syndrome", "Bladder cancer", "Stones", "Atrophic vaginitis"] },
    { label: "Recurrent UTI", items: ["Hydration and voiding advice", "Vaginal oestrogen after menopause", "Single-dose prophylaxis with a trigger", "Continuous low-dose prophylaxis", "Look for a cause"] },
  ],
  presentation: {
    symptoms: [
      { text: "Stinging or burning on passing urine", node: "symptoms", presents: ["urinary-symptoms"], claims: ["KID-UTI-010"] },
      { text: "Frequency, urgency, new nocturia or new incontinence", node: "symptoms", presents: ["urinary-symptoms"] },
      { text: "Lower abdominal pain; cloudy, offensive or bloodstained urine", node: "cystitis", presents: ["abdominal-pain", "haematuria"] },
      { text: "Fever, rigors, loin pain or vomiting (upper tract)", node: "upper", presents: ["fever", "loin-pain"] },
      { text: "Infant or young child: fever, vomiting, poor feeding, irritability", node: "upper", presents: ["the-sick-child"] },
      { text: "Older adult: new confusion only when accompanied by urinary symptoms or signs of infection", node: "upper", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Suprapubic tenderness, otherwise normal examination", node: "cystitis" },
      { text: "Renal angle tenderness or pyrexia suggests pyelonephritis", node: "upper" },
    ],
    labs: [
      { text: "Nitrite, leucocytes and blood on dipstick", node: "dipstick", presents: ["abnormal-urinalysis"] },
      { text: "Significant growth of a single organism on MSU", node: "culture" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from symptoms, with urine dipstick in women under 65",
        shows: {
          beginner: "Typical symptoms are usually enough. The test strip adds support when the picture is less clear.",
          student: "Dysuria with frequency and no vaginal discharge makes UTI very likely. Positive nitrite, or leucocytes with blood, supports it; a wholly negative dipstick makes it less likely. Dipstick is not used for diagnosis in older adults or with a catheter.",
        },
        node: "dipstick",
        claims: ["KID-UTI-020"],
      },
      { test: "Pregnancy test where relevant", shows: "Pregnancy changes antibiotic choice and duration and requires culture.", node: "risk", claims: ["KID-UTI-020"] },
    ],
    confirmatory: [
      { test: "Midstream urine for culture and sensitivities, before antibiotics", shows: "Sent for pregnant women, men, children, people over 65, catheterised patients (from the sampling port after changing the catheter if it has been in long), recurrent or persistent infection, treatment failure and visible haematuria.", node: "culture", claims: ["KID-UTI-001", "KID-UTI-020"] },
      { test: "In infants and children: clean-catch urine for microscopy and culture", shows: "Any infant with unexplained fever needs a urine sample; children under 3 months with suspected UTI are referred urgently to paediatrics.", node: "culture", claims: ["KID-UTI-020"] },
    ],
    definitive: [
      { test: "Renal tract ultrasound and urology or paediatric assessment in selected patients", shows: "Looks for residual urine, stones, obstruction or structural abnormality in men with recurrent or upper tract infection, in women with frequent recurrence and in children with atypical or recurrent infection.", node: "recurrent", claims: ["KID-UTI-020"] },
      { test: "Urgent suspected cancer referral for haematuria that persists or recurs after treatment in older adults", shows: "Haematuria should clear with the infection; if it does not, bladder cancer must be excluded.", node: "symptoms", claims: ["KID-UTI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for sepsis and for pyelonephritis (fever, rigors, loin pain, vomiting); these need a different antibiotic plan and sometimes admission", claims: ["KID-UTI-001", "KID-UTI-020"] },
      { action: "Infants under 3 months with suspected UTI: urgent paediatric referral for intravenous antibiotics", claims: ["KID-UTI-001"] },
    ],
    firstLine: [
      { action: "Non-pregnant women: consider a back-up or immediate prescription: nitrofurantoin 100 mg modified-release twice a day for 3 days (if eGFR is 45 or more) or trimethoprim 200 mg twice a day for 3 days (if resistance risk is low); second choices pivmecillinam or fosfomycin", claims: ["KID-UTI-001"] },
      { action: "Paracetamol or ibuprofen for pain and a good fluid intake; advise return if no better in 48 hours or if fever or loin pain develops", claims: ["KID-UTI-001"] },
    ],
    definitive: [
      { action: "Men: send a midstream urine before antibiotics, then an immediate 7-day course of trimethoprim or nitrofurantoin (not nitrofurantoin if the prostate may be involved); consider prostatitis or pyelonephritis if there is no improvement", claims: ["KID-UTI-001"] },
      { action: "Pregnancy: midstream urine culture, then an immediate 7-day course of nitrofurantoin (avoid near term); second choice cefalexin, or amoxicillin if the culture shows it will work; treat asymptomatic bacteriuria and confirm clearance", claims: ["KID-UTI-001", "KID-UTI-020"] },
      { action: "Catheter-associated infection: treat only if symptomatic, send culture, change or remove the catheter and give a longer course", claims: ["KID-UTI-020"] },
    ],
    escalation: [
      { action: "Recurrent infection: behavioural and hydration advice, vaginal oestrogen for postmenopausal women, then single-dose prophylaxis for an identifiable trigger or a trial of daily prophylaxis with review; investigate for an underlying cause", claims: ["KID-UTI-020"] },
      { action: "Treatment failure: review the culture, switch antibiotic according to sensitivities and reconsider the diagnosis", claims: ["KID-UTI-001"] },
    ],
  },
  reasoning: [
    { answer: "Regular complete voiding, urothelial defences and normal vaginal flora keep bacteria from establishing in the bladder." },
    { answer: "Bowel bacteria colonise the periurethral area, ascend the urethra, adhere to the bladder and multiply." },
    { answer: "The inflamed bladder is irritable and painful; bacteria may climb to the kidney or recur." },
    { answer: "Dysuria, frequency, urgency and suprapubic pain; in infants fever and poor feeding; in older adults the picture is less specific." },
    { answer: "Vaginitis and sexually transmitted infection, pyelonephritis, prostatitis, stones, bladder cancer, atrophic vaginitis and interstitial cystitis." },
    { answer: "Fever, rigors or loin pain; pregnancy; male sex; an infant; a catheter; visible haematuria that persists; signs of sepsis." },
    { answer: "Treat uncomplicated cystitis in women with the shortest effective course of a narrow-spectrum antibiotic; culture and treat for longer in everyone else." },
    { answer: "Pregnancy, sex, age, renal function, a catheter, recent antibiotic use and local resistance patterns change the antibiotic, its duration and the need for tests." },
  ],
  twist: {
    change: "An 86-year-old woman in a care home is 'not herself'. A urine dipstick done by staff is positive for leucocytes and nitrite. She has no dysuria, frequency, fever or suprapubic pain.",
    consequence: "Bacteria in the urine are common in older women and the dipstick cannot distinguish colonisation from infection. Without urinary symptoms or signs of infection this is not a UTI, and antibiotics would add harm without benefit. Look for other causes of delirium: pain, constipation, dehydration, medicines and other infections.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why lower urinary tract infection is far commoner in women than in men.",
      prompt: "Consider anatomy and local flora.",
      keyPoints: ["Short urethra in women", "Urethral opening close to the vagina and anus", "Bowel organisms colonise the introitus", "Intercourse helps bacteria into the bladder", "Longer male urethra and antibacterial prostatic secretions protect men"],
      model: "The female urethra is short and opens close to the vagina and anus, so bowel organisms that colonise the introitus have only a short distance to travel, and intercourse helps move them into the bladder. In men the urethra is much longer and prostatic secretions have antibacterial activity, so infection is unusual and prompts a search for a cause such as obstruction.",
      rule: "Short urethra, nearby reservoir.",
    },
    q2: {
      kind: "recognition",
      stem: "A 5-month-old boy has had a temperature of 39 °C for a day with vomiting and poor feeding. Examination finds no focus of infection.",
      prompt: "Which test must not be missed, and why?",
      keyPoints: ["Unexplained fever in an infant", "Non-specific presentation of UTI", "Clean-catch urine for microscopy and culture", "Risk of renal scarring and sepsis", "Start antibiotics promptly once the sample is obtained"],
      model: "A urine sample, ideally clean catch, for microscopy and culture. Infants with UTI present with fever, vomiting and poor feeding without urinary symptoms; missing it risks sepsis and renal scarring, and it may be the first sign of a structural abnormality.",
      answerLabel: "Urine sample for culture",
      rule: "Feverish infant with no focus: test the urine.",
    },
    q3: {
      kind: "management",
      stem: "A 28-year-old woman who is not pregnant has three days of dysuria and frequency. She is afebrile with no loin pain. Dipstick is positive for nitrite and leucocytes. Her renal function is normal and she has no allergies.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Nitrofurantoin for three days", why: "Correct. A short course of a narrow-spectrum agent is standard for uncomplicated cystitis in women." },
        { text: "Ciprofloxacin for seven days", why: "Broad spectrum with safety concerns; not for simple cystitis.", errorType: "application" },
        { text: "Co-amoxiclav for fourteen days", why: "Unnecessarily broad and long.", errorType: "threshold" },
        { text: "Intravenous gentamicin", why: "For severe upper tract infection or sepsis.", errorType: "threshold" },
        { text: "Await culture before any treatment", why: "Culture is not needed for a typical uncomplicated case.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Typical symptoms with a positive dipstick in a non-pregnant woman are treated empirically with a short course.",
      rule: "Simple cystitis in women: three days.",
    },
    q4: {
      kind: "management",
      stem: "At a routine antenatal visit at 14 weeks, a woman with no symptoms has a urine culture that grows E. coli; a repeat sample confirms it.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Treat with an antibiotic that is safe at this stage of pregnancy and repeat the culture afterwards", why: "Correct. Asymptomatic bacteriuria in pregnancy is treated because it risks pyelonephritis and preterm birth." },
        { text: "No treatment as she has no symptoms", why: "True outside pregnancy, not in it.", errorType: "application" },
        { text: "Treat only if she develops a fever", why: "Waits for the complication treatment is meant to prevent.", errorType: "sequencing" },
        { text: "Trimethoprim for three days", why: "Trimethoprim is a folate antagonist; it is avoided in early pregnancy, and the course is too short.", errorType: "knowledge" },
        { text: "Advise cranberry juice and review at term", why: "Not a treatment for bacteriuria in pregnancy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pregnancy is the main exception to the rule that bacteria without symptoms are left alone.",
      rule: "Asymptomatic bacteriuria: treat in pregnancy only.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old woman has dysuria for a week with a new vaginal discharge and bleeding after intercourse. She has a new partner. She has no frequency or urgency, and the urine dipstick shows leucocytes only, with no nitrite.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Chlamydia infection", why: "Correct. Dysuria with discharge, post-coital bleeding and sterile pyuria points to a sexually transmitted infection." },
        { text: "Uncomplicated cystitis", why: "Vaginal discharge makes UTI less likely, and frequency and urgency are absent.", errorType: "discrimination" },
        { text: "Acute pyelonephritis", why: "No fever or loin pain.", errorType: "reading" },
        { text: "Ureteric stone", why: "Causes colicky pain and haematuria.", errorType: "discrimination" },
        { text: "Bladder cancer", why: "Very unlikely at this age and would cause haematuria.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Vaginal discharge lowers the probability of UTI, and sterile pyuria in a sexually active young adult calls for testing for sexually transmitted infection.",
      rule: "Dysuria plus discharge: think sexual health.",
    },
  },
  levels: {
    "Bowel bacteria colonise the urethral opening": { beginner: "Gut bacteria reach the opening of the urethra" },
    "Bacteria ascend the urethra and adhere to the bladder": { beginner: "Bacteria climb into the bladder and cling on" },
    "Inflammation of the bladder lining": { beginner: "The bladder lining becomes sore and swollen" },
    "Dysuria, frequency, urgency, suprapubic pain": { beginner: "Stinging, going often, low tummy ache" },
    "Nitrite and leucocyte esterase on dipstick": { beginner: "A test strip shows signs of bacteria and white cells" },
    "Bacterial growth on urine culture": { beginner: "The lab grows the bacteria from the urine" },
    "Pyelonephritis and urosepsis": { beginner: "The infection can reach the kidney and the blood" },
    "Recurrent infection; renal scarring in children": { beginner: "It can keep coming back" },
  },
  enquiry: {
    opening: "Antibiotics clear the urine, yet in many women the same strain is back within months. Where was it in the meantime?",
    questions: [
      {
        question: "Do recurrent infections come from outside each time, or from bacteria hiding in the bladder wall?",
        status: "emerging",
        answer: {
          beginner: "Both seem to happen. Bacteria can come back from the bowel, where the same strain lives on. There is also evidence that some hide inside the cells of the bladder lining, out of reach of antibiotics, and re-emerge later.",
          student: "Recurrence with the same strain is common. The bowel and vagina act as reservoirs for reinfection. In experimental models uropathogenic E. coli invade superficial bladder cells, form intracellular communities and later quiescent reservoirs that can reseed the urine; evidence of similar structures has been reported in human urine samples.",
          advanced: "Intracellular persistence would explain the limited benefit of repeated short courses and suggests different targets, such as blocking fimbrial adhesion. How much human recurrence it accounts for, compared with reinfection from the gut reservoir, is unresolved, and the two routes are not exclusive.",
        },
        discriminate: "Genome sequencing of paired urinary and faecal isolates over time, with sampling of bladder tissue between episodes, would show whether a recurrent strain persisted in the bladder or re-entered from the bowel.",
        limits: "Most mechanistic evidence comes from mouse models; bladder biopsy between episodes is rarely justified in otherwise well women.",
        claims: ["KID-UTI-010"],
      },
    ],
  },
  sources: [S.ng109, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-UTI-010", text: "Host defences of the urinary tract; ascending infection with bowel organisms and bacterial adhesion; risk factors by sex and age; mechanism of irritative symptoms; basis of the nitrite and leucocyte esterase tests and their limits; colonisation versus infection in older adults; progression to pyelonephritis; recurrence and renal scarring in children; intracellular bacterial persistence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-UTI-001", text: "Lower UTI: self-care with paracetamol or ibuprofen and fluids; non-pregnant women back-up or immediate antibiotic: nitrofurantoin 100 mg MR twice daily 3 days (eGFR 45 or more) or trimethoprim 200 mg twice daily 3 days (low resistance risk), second choices pivmecillinam or fosfomycin; pregnant women and men: midstream urine before antibiotics and immediate 7-day course (pregnancy nitrofurantoin first, then amoxicillin if susceptible or cefalexin; men trimethoprim or nitrofurantoin, not nitrofurantoin with prostate involvement); treat asymptomatic bacteriuria in pregnancy only; reassess if no improvement within 48 hours; refer if sepsis; under 3 months refer to paediatrics for intravenous antibiotics.", source: "nice-ng109", locator: "Recommendations 1.1.1 to 1.4.1, tables 1 to 4", review: "unreviewed" },
    { id: "KID-UTI-020", text: "Clinical diagnosis with dipstick in women under 65; no dipstick diagnosis in older adults or with catheters; who needs a urine culture; urine sampling and urgent referral in infants; three-day nitrofurantoin or trimethoprim for non-pregnant women with renal function and resistance caveats; seven-day courses and culture for men and in pregnancy with trimester cautions; treating asymptomatic bacteriuria only in pregnancy; catheter-associated infection; management of recurrent infection; imaging and suspected cancer referral for persistent haematuria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
