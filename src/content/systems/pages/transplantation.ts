import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Transplantation, including graft rejection and immunosuppression. Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management written from general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const transplantation: TopicPage = {
  slug: "transplantation",
  vignette: {
    text:
      "A 45-year-old man received a kidney from a deceased donor four months ago. He takes tacrolimus, mycophenolate and prednisolone. At a routine clinic his creatinine has risen compared with last month. He feels well, but admits he missed several doses while away. A week ago his GP started clarithromycin for a chest infection.",
    question: "Why might the new kidney be failing, and how could a course of antibiotics be involved?",
    reveal:
      "Possible acute rejection of the kidney transplant: missed immunosuppression lets recipient T cells attack donor tissue. Alternatively, clarithromycin inhibits the enzyme that breaks down tacrolimus, so levels rise and cause calcineurin-inhibitor nephrotoxicity. Check tacrolimus trough level, urine, ultrasound with Doppler, donor-specific antibodies and, if unclear, a graft biopsy, with prompt transplant team involvement.",
  },
  summary: {
    beginner:
      "A transplant replaces a failed organ, such as a kidney, liver, heart or lungs, with one from a donor. The body's immune system sees the new organ as foreign and tries to attack it; this is rejection. Lifelong anti-rejection medicines hold the immune system back, but they also raise the risk of infections and some cancers.",
    student:
      "Solid organ transplantation (kidney most commonly; also liver, heart, lung, pancreas) and haematopoietic stem cell transplantation (HSCT) restore function in end-stage disease. Rejection is driven by recognition of donor human leucocyte antigens (HLA): hyperacute (minutes to hours, preformed antibodies, prevented by ABO matching and crossmatch), acute (T cell-mediated or antibody-mediated, typically weeks to months, often asymptomatic with rising creatinine or liver tests) and chronic (months to years, vascular and fibrotic injury). Maintenance immunosuppression usually combines a calcineurin inhibitor (tacrolimus or ciclosporin), an antiproliferative (mycophenolate or azathioprine) and often a corticosteroid. Complications: opportunistic infection (cytomegalovirus, Pneumocystis), malignancy (skin cancer, post-transplant lymphoproliferative disorder), drug toxicity and interactions. HSCT adds graft-versus-host disease (GVHD).",
    advanced:
      "Direct allorecognition (recipient T cells reacting to intact donor HLA on donor antigen-presenting cells) dominates early rejection; indirect recognition of processed donor peptides drives antibody formation and chronic rejection. Antibody-mediated rejection, with donor-specific antibodies and complement deposition (C4d), is a major cause of late graft loss and responds less well to treatment than cellular rejection. The immunosuppressive balance is individual: too little risks rejection, too much risks infection, cancer and nephrotoxicity.",
  },
  normal: {
    beginner: "The immune system checks the 'name badges' on cells. Your own badges are ignored; foreign badges trigger an attack.",
    student:
      "HLA class I (on all nucleated cells) and class II (on antigen-presenting cells) present peptides to CD8 and CD4 T cells. Thymic selection and peripheral tolerance prevent reactions to self. T cell activation needs antigen recognition, co-stimulation and interleukin-2 driven proliferation.",
    advanced: "HLA genes are highly polymorphic, so a high proportion of T cells cross-react with foreign HLA; this explains the strength of alloimmune responses.",
  },
  keyPoints: [
    "Rejection is immune attack on donor HLA: hyperacute (minutes to hours), acute (weeks to months), chronic (months to years).",
    "Acute rejection is often silent: a rise in creatinine or liver tests may be the only sign.",
    "Maintenance immunosuppression: calcineurin inhibitor, antiproliferative and often a steroid.",
    "Tacrolimus has a narrow therapeutic range and many interactions (for example macrolides and azoles raise levels).",
    "Transplant recipients are at higher risk of infection and skin cancer; involve the transplant team early.",
  ],
  mechanism: [
    {
      id: "graft",
      kind: "trigger",
      label: "Organ from a genetically different donor",
      why: {
        beginner: "The new organ carries the donor's own name badges, which differ from the recipient's.",
        student: "End-stage organ failure is treated with a graft; matching for ABO blood group is essential and HLA matching reduces, but rarely removes, mismatch.",
      },
      claims: ["GM-TX-010"],
    },
    {
      id: "allorecognition",
      kind: "process",
      label: "Recipient T cells recognise donor HLA",
      from: [{ id: "graft", verb: "presents foreign HLA, triggering", type: "causes" }],
      predict: "What would happen to the graft if the recipient already had antibodies against donor antigens?",
      why: {
        beginner: "The immune system spots the foreign badges and gets ready to attack.",
        student: "Direct and indirect allorecognition activate CD4 and CD8 T cells; interleukin-2 drives clonal expansion; B cells may make donor-specific antibodies.",
      },
      claims: ["GM-TX-010"],
    },
    {
      id: "hyperacute",
      kind: "complication",
      label: "Hyperacute rejection from preformed antibodies",
      from: [{ id: "graft", verb: "with preformed antibodies causes", type: "risk" }],
      why: "Antibodies against ABO or HLA antigens bind graft endothelium within minutes to hours, activating complement and causing thrombosis; prevented by ABO matching and a negative crossmatch.",
      claims: ["GM-TX-010", "GM-TX-020"],
    },
    {
      id: "immunosuppression",
      kind: "compensation",
      label: "Immunosuppressants block T cell activation",
      from: [{ id: "allorecognition", verb: "is restrained by", type: "compensates" }],
      why: {
        beginner: "Anti-rejection medicines turn down the immune attack, but only while they are taken.",
        student: "Calcineurin inhibitors block interleukin-2 transcription; mycophenolate and azathioprine block lymphocyte proliferation; steroids suppress cytokines broadly.",
      },
      claims: ["GM-TX-010", "GM-TX-020"],
    },
    {
      id: "acute",
      kind: "process",
      label: "Acute cellular or antibody-mediated rejection",
      from: [{ id: "allorecognition", verb: "if inadequately suppressed causes", type: "causes" }],
      why: {
        beginner: "If the medicines are missed or too low, the immune cells attack the organ.",
        student: "T cells infiltrate the graft (tubulitis in the kidney) or antibodies injure capillaries; non-adherence and low drug levels are common triggers.",
      },
      claims: ["GM-TX-010"],
    },
    {
      id: "dysfunction",
      kind: "sign",
      label: "Graft dysfunction, often without symptoms",
      from: [{ id: "acute", verb: "shows as", type: "causes" }],
      why: "Often found on routine monitoring; there may be fever, graft tenderness, falling urine output, jaundice or breathlessness depending on the organ.",
      claims: ["GM-TX-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Rising creatinine or liver tests; rejection on biopsy",
      from: [{ id: "acute", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the organ is struggling; a small tissue sample shows the attack.",
        student: "Trough drug level, donor-specific antibodies and Doppler ultrasound narrow the cause; biopsy confirms rejection and distinguishes drug toxicity, infection (BK virus) or recurrence.",
      },
      claims: ["GM-TX-020"],
    },
    {
      id: "side-effects",
      kind: "complication",
      label: "Infection, cancer and drug toxicity",
      from: [{ id: "immunosuppression", verb: "as a cost carries", type: "risk" }],
      why: {
        beginner: "A turned-down immune system lets infections and some cancers take hold, and the medicines have side effects.",
        student: "Opportunistic infection (CMV, Pneumocystis, BK virus), skin cancer and post-transplant lymphoproliferative disorder (EBV-driven); tacrolimus causes nephrotoxicity, tremor, hypertension and diabetes; steroids add bone and metabolic harm.",
      },
      claims: ["GM-TX-010"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic rejection and graft loss",
      from: [{ id: "acute", verb: "repeated or ongoing injury leads to", type: "risk" }],
      why: "Progressive fibrosis and vascular narrowing (allograft vasculopathy, bronchiolitis obliterans in lung) gradually destroy the graft; antibody-mediated injury is a major driver.",
      claims: ["GM-TX-010"],
    },
  ],
  mindMap: [
    { label: "Rejection types", items: ["Hyperacute", "Acute cellular", "Antibody-mediated", "Chronic"] },
    { label: "Immunosuppressants", items: ["Tacrolimus", "Ciclosporin", "Mycophenolate", "Azathioprine", "Prednisolone", "Induction antibodies"] },
    { label: "Infections", items: ["Cytomegalovirus", "Pneumocystis", "BK virus", "EBV", "Fungal"] },
    { label: "Cancers", items: ["Squamous cell skin cancer", "Post-transplant lymphoproliferative disorder", "Kaposi sarcoma"] },
    { label: "Drug cautions", items: ["Macrolides and azoles raise tacrolimus", "Rifampicin lowers it", "Allopurinol with azathioprine", "Avoid live vaccines"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: found on routine blood tests", node: "dysfunction" },
      { text: "Fever, malaise and graft pain or tenderness", node: "dysfunction", presents: ["fever"] },
      { text: "Reduced urine output (kidney), jaundice (liver), breathlessness (lung or heart)", node: "dysfunction", presents: ["oliguria-anuria", "jaundice", "breathlessness"] },
      { text: "Fever, cough or diarrhoea from opportunistic infection", node: "side-effects", presents: ["cough", "diarrhoea"], claims: ["GM-TX-010"] },
      { text: "New or changing skin lesions", node: "side-effects", presents: ["skin-lesion"] },
    ],
    signs: [
      { text: "Tender, swollen graft; hypertension or fluid overload", node: "dysfunction", presents: ["high-blood-pressure"] },
      { text: "Tremor from calcineurin inhibitor toxicity", node: "side-effects", presents: ["tremor"] },
    ],
    labs: [
      { text: "Rising creatinine or liver enzymes", node: "labs" },
      { text: "Raised tacrolimus trough level, hyperkalaemia, hyperglycaemia", node: "side-effects" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Graft function bloods, FBC, electrolytes and immunosuppressant trough level",
        shows: {
          beginner: "Shows how the new organ is working and whether the medicine level is right.",
          student: "Low levels suggest non-adherence or an enzyme-inducing drug (rejection risk); high levels suggest toxicity or an inhibiting drug.",
        },
        node: "labs",
        claims: ["GM-TX-020"],
      },
      { test: "Infection screen: cultures, urine, CMV and BK virus PCR, chest imaging as indicated", shows: "Opportunistic infection can mimic or trigger rejection.", node: "side-effects", claims: ["GM-TX-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound with Doppler of the graft", shows: "Excludes obstruction, collections and vascular thrombosis.", node: "labs", claims: ["GM-TX-020"] },
      { test: "Donor-specific HLA antibodies", shows: "Support antibody-mediated rejection.", node: "acute", claims: ["GM-TX-020"] },
    ],
    definitive: [
      { test: "Graft biopsy", shows: "Confirms and grades rejection and separates it from drug toxicity, infection or disease recurrence.", node: "acute", claims: ["GM-TX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unwell transplant recipient: assess for sepsis and treat promptly; contact the transplant team early; do not stop or change immunosuppression without specialist advice", claims: ["GM-TX-001", "GM-TX-020"] },
      { action: "Check every new prescription for interactions with the immunosuppressants", claims: ["GM-TX-020"] },
    ],
    firstLine: [
      { action: "Maintenance immunosuppression with a calcineurin inhibitor, an antiproliferative and often a steroid, with trough-level monitoring and adherence support", claims: ["GM-TX-020"] },
      { action: "Prophylaxis against Pneumocystis and CMV in the early period; inactivated vaccines, no live vaccines; sun protection and skin checks", claims: ["GM-TX-020"] },
    ],
    definitive: [
      { action: "Acute cellular rejection: pulsed high-dose intravenous methylprednisolone and optimisation of maintenance therapy", claims: ["GM-TX-020"] },
      { action: "Antibody-mediated rejection: specialist treatment such as plasma exchange and intravenous immunoglobulin", claims: ["GM-TX-020"] },
    ],
    escalation: [
      { action: "Steroid-resistant rejection: T cell-depleting antibody therapy; irreversible graft failure: return to dialysis or consider retransplantation", claims: ["GM-TX-002", "GM-TX-020"] },
    ],
  },
  reasoning: [
    { answer: "T cells ignore self HLA and react strongly to foreign HLA." },
    { answer: "Donor HLA activates recipient T cells and B cells unless immunosuppression holds them back." },
    { answer: "Rejection injures the graft; immunosuppression trades this for infection, cancer and drug toxicity." },
    { answer: "Often a silent rise in creatinine or liver tests; sometimes fever, graft pain or organ-specific failure." },
    { answer: "Rejection, calcineurin inhibitor toxicity, infection (CMV, BK virus), obstruction or vascular thrombosis, recurrent disease, dehydration." },
    { answer: "Sepsis in an immunosuppressed person, sudden graft failure, and very high or very low drug levels." },
    { answer: "Find the cause before changing immunosuppression: level, ultrasound, antibodies, then biopsy; treat rejection with pulsed steroids." },
    { answer: "Non-adherence, new interacting drugs, antibody-mediated rather than cellular rejection, and pregnancy or infection altering the balance." },
  ],
  twist: {
    change: "Six weeks after a stem cell transplant for leukaemia, a woman develops a rash on her palms, profuse diarrhoea and jaundice.",
    consequence: "Here the donor immune cells attack the recipient: acute graft-versus-host disease of skin, gut and liver. It is the reverse of rejection and is treated with increased immunosuppression, usually steroids, under the transplant team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a calcineurin inhibitor prevents rejection, and why it raises the risk of infection.",
      prompt: "Follow the signal from T cell receptor to proliferation.",
      keyPoints: ["Donor HLA activates T cell receptor", "Calcineurin activates NFAT", "Interleukin-2 transcription drives T cell proliferation", "Blocking this suppresses all T cell responses, including to microbes"],
      model: "T cell receptor signalling activates calcineurin, which dephosphorylates NFAT so that interleukin-2 is transcribed and T cells proliferate. Tacrolimus and ciclosporin block calcineurin, so alloreactive T cells do not expand; the same block weakens responses to viruses and fungi.",
      rule: "Block interleukin-2, block rejection, open the door to infection.",
    },
    q2: {
      kind: "recognition",
      stem: "Minutes after the vascular clamps are released, a newly transplanted kidney turns mottled and dusky.",
      prompt: "What has happened and how is it prevented?",
      keyPoints: ["Minutes after reperfusion", "Preformed recipient antibodies", "Complement and thrombosis", "Prevented by ABO matching and crossmatch"],
      model: "Hyperacute rejection: preformed antibodies against donor ABO or HLA antigens bind the graft endothelium, activate complement and cause thrombosis. It is prevented by ABO compatibility and a negative crossmatch.",
      answerLabel: "Hyperacute rejection",
      rule: "Minutes: preformed antibody.",
    },
    q3: {
      kind: "management",
      stem: "A kidney transplant recipient on tacrolimus is prescribed clarithromycin. Ten days later her creatinine has risen and she has a tremor.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Raised tacrolimus level from enzyme inhibition", why: "Correct. Clarithromycin inhibits CYP3A4, raising tacrolimus and causing nephrotoxicity and tremor." },
        { text: "Acute rejection from low tacrolimus", why: "An enzyme inhibitor raises, not lowers, the level.", errorType: "mechanism" },
        { text: "Hyperacute rejection", why: "Occurs within minutes to hours of transplantation.", errorType: "threshold" },
        { text: "Chronic rejection", why: "Gradual over months to years, not linked to a new drug.", errorType: "discrimination" },
        { text: "Post-transplant lymphoproliferative disorder", why: "Does not explain the drug-timed rise and tremor.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Check the trough level and stop or replace the interacting drug with the transplant team's advice.",
      rule: "New drug plus tacrolimus: check the level.",
    },
    q4: {
      kind: "investigation",
      stem: "A liver transplant recipient has rising liver enzymes three months after transplant. Tacrolimus level is in range and ultrasound with Doppler is normal.",
      lead: "Which investigation will confirm the diagnosis?",
      options: [
        { text: "Liver biopsy", why: "Correct. Histology confirms and grades rejection and excludes other causes." },
        { text: "Repeat liver tests in a month", why: "Delays treatment of possible rejection.", errorType: "application" },
        { text: "CT abdomen", why: "Adds little after a normal Doppler ultrasound.", errorType: "knowledge" },
        { text: "Hepatitis A serology", why: "Not the leading concern; does not assess rejection.", errorType: "reading" },
        { text: "Empirical increase in steroids without biopsy", why: "Treating before confirming risks over-immunosuppression if the cause is infection.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Exclude level and vascular problems, then biopsy.",
      rule: "Unexplained graft dysfunction: biopsy.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which cancer is most increased in long-term solid organ transplant recipients?",
      lead: "Choose one.",
      options: [
        { text: "Cutaneous squamous cell carcinoma", why: "Correct. Risk is greatly increased; annual skin checks and sun protection." },
        { text: "Breast cancer", why: "Not the most increased.", errorType: "knowledge" },
        { text: "Prostate cancer", why: "Not the most increased.", errorType: "knowledge" },
        { text: "Colorectal cancer", why: "Screening continues, but this is not the most increased.", errorType: "discrimination" },
        { text: "Glioma", why: "Not linked to immunosuppression.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Virus-associated and UV-related cancers rise most with immunosuppression: skin squamous cell carcinoma and EBV-driven lymphoma.",
      rule: "Transplant: check the skin.",
    },
  },
  levels: {
    "Organ from a genetically different donor": { beginner: "A new organ with different badges" },
    "Recipient T cells recognise donor HLA": { beginner: "Immune cells spot it as foreign" },
    "Hyperacute rejection from preformed antibodies": { beginner: "Instant attack by existing antibodies" },
    "Immunosuppressants block T cell activation": { beginner: "Medicines hold the attack back" },
    "Acute cellular or antibody-mediated rejection": { beginner: "The immune system attacks the organ" },
    "Graft dysfunction, often without symptoms": { beginner: "The organ works less well" },
    "Rising creatinine or liver tests; rejection on biopsy": { beginner: "Blood tests and a biopsy show it" },
    "Infection, cancer and drug toxicity": { beginner: "Infections, cancers and side effects" },
    "Chronic rejection and graft loss": { beginner: "Slow scarring until the organ fails" },
  },
  enquiry: {
    opening: "Every transplant recipient takes medicines for life to stop rejection, and those medicines cause much of the long-term harm.",
    questions: [
      {
        question: "Could a recipient be made to accept a graft permanently without lifelong immunosuppression?",
        status: "emerging",
        answer: {
          beginner: "A few people have managed to stop their medicines without rejecting the organ. Researchers are trying to make this happen on purpose.",
          student: "Operational tolerance occurs occasionally, more often after liver than kidney transplantation. Approaches under study include combining the organ with donor stem cells to create mixed chimerism and expanding regulatory T cells.",
          advanced: "Small studies have achieved drug-free kidney graft survival in some recipients of combined kidney and stem cell transplants, at the cost of conditioning toxicity and a risk of graft-versus-host disease. Reliable markers of who is tolerant do not yet exist, so withdrawal outside trials is unsafe.",
        },
        discriminate: "Could a blood or biopsy signature predict which recipients will stay rejection-free after stopping drugs?",
        limits: "Small, selected cohorts with short follow-up; results may not apply to deceased-donor or highly sensitised recipients.",
        claims: ["GM-TX-010"],
      },
    ],
  },
  sources: [S.ng107, S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-TX-010", text: "HLA and allorecognition, interleukin-2 driven T cell activation, mechanisms of calcineurin inhibitors, antiproliferatives and steroids, hyperacute, acute cellular, antibody-mediated and chronic rejection, opportunistic infections, post-transplant malignancy, tacrolimus toxicity and CYP3A4 interactions, graft-versus-host disease, and research on operational tolerance and mixed chimerism. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-TX-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "GM-TX-002", text: "NICE NG107: consider starting dialysis for symptoms of uraemia affecting daily life, biochemical measures or uncontrollable fluid overload, or at an eGFR of around 5 to 7 mL/min/1.73 m2 without symptoms; start assessment for renal replacement therapy or conservative management at least 1 year ahead, with shared decision-making; offer a choice of RRT or conservative management; include living donor transplantation, and offer pre-emptive living donor transplant or pre-emptive listing to eligible people; do not exclude from transplant on BMI alone; offer dialysis at home or in centre (consider haemodiafiltration in centre; peritoneal dialysis first choice for children 2 years and under); create an arteriovenous fistula around 6 months before dialysis, with ultrasound vessel mapping, and a surgically placed peritoneal catheter around 2 weeks before; specialist renal dietitian assessment.", source: "nice-ng107", locator: "Recommendations 1.1.2, 1.2.1-1.2.3, 1.3.1-1.3.11, 1.4.1-1.4.4, 1.5.4, 1.6.1-1.6.2, 1.7.1-1.7.2, 1.8.1-1.8.11", review: "unreviewed" },
    { id: "GM-TX-020", text: "ABO matching and crossmatch; graft function bloods and trough levels; infection screen including CMV and BK PCR; Doppler ultrasound; donor-specific antibodies; graft biopsy to confirm rejection; prompt sepsis treatment and early transplant team contact without unsupervised changes to immunosuppression; interaction checks; triple maintenance therapy; Pneumocystis and CMV prophylaxis; avoid live vaccines; skin surveillance; pulsed methylprednisolone for cellular rejection; plasma exchange and immunoglobulin for antibody-mediated rejection; T cell-depleting therapy for steroid-resistant rejection; dialysis or retransplantation for graft failure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
