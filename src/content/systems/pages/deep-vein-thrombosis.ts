import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Deep vein thrombosis of the leg. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against guidance.
 * Pulmonary embolism has its own page.
 */
export const deepVeinThrombosis: TopicPage = {
  slug: "deep-vein-thrombosis",
  vignette: {
    text:
      "A 58-year-old woman had a total knee replacement three weeks ago and has spent most of her time since in a chair. For two days her left calf has ached and the whole leg below the knee has swollen. The calf is warm, tender along the back and 4 cm larger than the right, with pitting at the ankle. She is not breathless.",
    question: "Why this leg, why now, and what is the danger if nothing is done?",
    reveal:
      "A deep vein thrombosis. Surgery near the vein, three weeks of immobility and the clotting response to an operation have combined to form a clot in the deep veins of the leg. It blocks venous drainage, so the leg swells. The danger is that part of it breaks off and lodges in the lungs. She scores as likely on a clinical score, so she needs a proximal leg vein ultrasound and anticoagulation.",
  },
  summary: {
    beginner:
      "A deep vein thrombosis is a blood clot in one of the large veins inside the leg. It blocks blood draining from the leg, so the leg becomes swollen, warm and sore. A piece can break off and travel to the lungs, which is dangerous. It is found with an ultrasound scan and treated with blood-thinning tablets, usually for at least three months.",
    student:
      "Deep vein thrombosis (DVT) is thrombus in the deep veins, usually of the leg, arising from Virchow's triad of stasis, hypercoagulability and vessel wall injury. Assess with the two-level Wells score. DVT likely (2 points or more): proximal leg vein ultrasound, ideally within 4 hours; if that is not possible take a D-dimer, give interim anticoagulation and scan within 24 hours. DVT unlikely: D-dimer, and scan only if it is raised. Treat confirmed proximal DVT with a direct oral anticoagulant (DOAC), usually apixaban or rivaroxaban, for at least 3 months; longer is considered when the clot was unprovoked. Complications are pulmonary embolism (PE) and post-thrombotic syndrome.",
    advanced:
      "The Wells score estimates pre-test probability, and D-dimer is sensitive but not specific, so it is useful only to exclude disease in those at low probability. A single negative proximal scan does not exclude a calf clot that may yet extend, which is the reason for a repeat scan when probability and D-dimer are both high. Duration of treatment is a trade between recurrence risk, which is highest after an unprovoked event, and bleeding risk, which accumulates with every year on treatment.",
  },
  normal: {
    beginner:
      "Blood returns from the legs through deep veins. Calf muscles squeeze the veins as you walk and one-way valves stop blood falling back. Flowing blood does not clot inside a healthy vein.",
    student:
      "Venous return from the legs depends on the calf muscle pump and competent valves. Intact endothelium is antithrombotic, and natural anticoagulants (antithrombin, proteins C and S) and fibrinolysis balance the clotting cascade.",
    advanced: "Flow is slowest, and oxygen tension lowest, in the pockets behind venous valve cusps, which is where venous thrombi are thought to begin.",
  },
  keyPoints: [
    "Unilateral leg swelling with a risk factor: think DVT.",
    "Wells score first: likely goes to ultrasound, unlikely goes to D-dimer.",
    "If the scan will be delayed, give interim anticoagulation.",
    "A DOAC for at least 3 months is the usual treatment.",
    "Breathlessness, chest pain or haemoptysis means possible PE.",
    "No obvious provoking factor: take a history and examine for an underlying cause, including cancer.",
  ],
  mechanism: [
    {
      id: "virchow",
      kind: "trigger",
      label: "Stasis, hypercoagulability and vein wall injury",
      why: {
        beginner: "Slow-moving blood, blood that clots more easily and a damaged vein each make a clot more likely. Often two or three act together.",
        student: "Virchow's triad. Stasis: immobility, surgery, long travel, plaster cast. Hypercoagulability: cancer, pregnancy and the puerperium, combined hormonal contraception, hormone replacement, thrombophilia, obesity. Wall injury: surgery, trauma, previous DVT, venous catheters.",
      },
      claims: ["CV-DVT-010"],
    },
    {
      id: "thrombus",
      kind: "process",
      label: "Thrombus forms in a deep calf vein",
      from: [{ id: "virchow", verb: "allow", type: "causes" }],
      why: {
        beginner: "A clot starts in a quiet corner behind a vein valve.",
        student: "Venous thrombi are rich in fibrin and red cells and form in low-flow valve pockets, which is why anticoagulants rather than antiplatelets are the main treatment.",
      },
      claims: ["CV-DVT-010"],
    },
    {
      id: "extend",
      kind: "process",
      label: "Clot extends into the popliteal and femoral veins",
      from: [{ id: "thrombus", verb: "grows and", type: "causes" }],
      why: {
        beginner: "The clot grows up the leg into bigger veins.",
        student: "Proximal (popliteal and above) thrombi are larger and carry most of the embolic risk; some isolated calf thrombi resolve and some extend.",
      },
      claims: ["CV-DVT-010"],
    },
    {
      id: "obstruct",
      kind: "process",
      label: "Venous outflow is blocked and venous pressure rises",
      from: [{ id: "extend", verb: "so that", type: "causes" }],
      predict: "Blood can still enter the leg through the arteries but cannot leave easily. What happens to the tissue?",
      why: {
        beginner: "Blood arrives but cannot drain, so fluid is pushed out into the tissues.",
        student: "Raised capillary hydrostatic pressure drives fluid into the interstitium; inflammation of the vein wall adds pain and warmth.",
      },
      claims: ["CV-DVT-010"],
    },
    {
      id: "leg",
      kind: "symptom",
      label: "Painful, swollen leg on one side",
      from: [{ id: "obstruct", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The leg aches and swells. It is almost always only one leg.",
        student: "Calf pain and swelling, usually unilateral. Many DVTs are silent, especially after surgery.",
      },
      claims: ["CV-DVT-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Pitting oedema, warmth, tenderness along the deep veins, distended superficial veins",
      from: [{ id: "obstruct", verb: "produces", type: "reveals" }],
      why: "These are the components of the Wells score: calf swelling more than 3 cm greater than the other side, pitting oedema confined to the affected leg, whole leg swelling, localised tenderness along the deep veins and collateral superficial veins.",
      claims: ["CV-DVT-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised D-dimer; vein will not compress on ultrasound",
      from: [{ id: "extend", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A blood test picks up clot breakdown products. An ultrasound probe cannot squash a vein that is full of clot.",
        student: "D-dimer is a fibrin degradation product: sensitive, not specific (raised by surgery, infection, cancer, pregnancy and age). A non-compressible vein on compression ultrasound is diagnostic.",
      },
      claims: ["CV-DVT-010"],
    },
    {
      id: "pe",
      kind: "complication",
      label: "Pulmonary embolism",
      from: [{ id: "extend", verb: "can break off and cause", type: "risk" }],
      why: {
        beginner: "A piece of clot travels through the heart and lodges in the lungs.",
        student: "Embolus travels through the right heart to the pulmonary arteries: pleuritic pain, breathlessness, haemoptysis, tachycardia, or collapse if large.",
      },
      claims: ["CV-DVT-010"],
    },
    {
      id: "pts",
      kind: "complication",
      label: "Post-thrombotic syndrome",
      from: [{ id: "obstruct", verb: "over months damages valves, leading to", type: "risk" }],
      why: {
        beginner: "The clot scars the vein valves, so the leg stays heavy and swollen and the skin can break down.",
        student: "Valve destruction and residual obstruction cause chronic venous hypertension: aching, swelling, skin pigmentation, lipodermatosclerosis and venous ulcers.",
      },
      claims: ["CV-DVT-010"],
    },
  ],
  mindMap: [
    { label: "Stasis", items: ["Immobility", "Recent surgery", "Long-distance travel", "Plaster cast"] },
    { label: "Hypercoagulability", items: ["Active cancer", "Pregnancy and puerperium", "Combined hormonal contraception", "Thrombophilia", "Obesity"] },
    { label: "Wall injury", items: ["Orthopaedic surgery", "Trauma", "Previous DVT", "Venous catheter"] },
    { label: "Differentials", items: ["Cellulitis", "Ruptured Baker's cyst", "Calf muscle tear", "Lymphoedema", "Chronic venous insufficiency", "Heart failure"] },
    { label: "Treatment", items: ["Direct oral anticoagulant", "Low molecular weight heparin", "Warfarin", "Inferior vena cava filter"] },
    { label: "Complications", items: ["Pulmonary embolism", "Post-thrombotic syndrome", "Recurrence", "Bleeding on treatment"] },
  ],
  presentation: {
    symptoms: [
      { text: "Unilateral calf or leg pain", node: "leg", presents: ["swollen-limb-s"] },
      { text: "Swelling of the leg", node: "leg", presents: ["swollen-limb-s", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Breathlessness, pleuritic chest pain or haemoptysis: possible pulmonary embolism", node: "pe", presents: ["breathlessness", "pain-on-inspiration", "haemoptysis"] },
      { text: "No symptoms at all, especially after surgery", node: "thrombus" },
    ],
    signs: [
      { text: "Calf more than 3 cm larger than the other side", node: "signs" },
      { text: "Pitting oedema confined to the affected leg", node: "signs" },
      { text: "Tenderness along the line of the deep veins, warmth, distended superficial veins", node: "signs" },
      { text: "Massively swollen, blue, painful leg with threatened circulation (rare)", node: "obstruct", presents: ["pulseless-limb"] },
    ],
    labs: [
      { text: "Raised D-dimer", node: "tests" },
      { text: "Non-compressible vein on ultrasound", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Two-level Wells score for DVT",
        shows: {
          beginner: "A points score from the history and examination sorts people into likely and unlikely, which decides the next test.",
          student: "2 points or more: DVT likely. 1 point or less: DVT unlikely. An alternative diagnosis at least as likely as DVT subtracts 2 points.",
        },
        node: "signs",
        claims: ["CV-DVT-001"],
      },
      { test: "D-dimer when DVT is unlikely", shows: "A negative result with a low score makes DVT very unlikely, so no scan is needed. A positive result leads to ultrasound.", node: "tests", claims: ["CV-DVT-001"] },
      { test: "FBC, renal and liver function, clotting screen", shows: "Baseline before anticoagulation and to guide the choice of medicine.", node: "virchow", claims: ["CV-DVT-001"] },
    ],
    confirmatory: [
      { test: "Proximal leg vein ultrasound", shows: "A vein that will not compress confirms DVT. Offered within 4 hours when DVT is likely; otherwise D-dimer, interim anticoagulation and a scan within 24 hours.", node: "tests", claims: ["CV-DVT-001"] },
    ],
    definitive: [
      { test: "Repeat ultrasound 6 to 8 days later if the first scan is negative but the D-dimer is raised and DVT is likely", shows: "Catches a calf clot that has extended since the first scan.", node: "extend", claims: ["CV-DVT-001"] },
      { test: "Unprovoked DVT: review the history, examine fully and check baseline bloods for an underlying cause", shows: "Looks for undiagnosed cancer. NICE advises no further tests for cancer unless there are relevant symptoms or signs.", node: "virchow", claims: ["CV-DVT-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Interim therapeutic anticoagulation if the scan or its result will be delayed", claims: ["CV-DVT-001"] },
      { action: "Any features of pulmonary embolism or a threatened limb: same-day hospital assessment", claims: ["CV-DVT-020"] },
    ],
    firstLine: [
      { action: "Confirmed proximal DVT: a direct oral anticoagulant, usually apixaban or rivaroxaban, taking account of renal function, weight, bleeding risk, other medicines and preference", claims: ["CV-DVT-001"] },
      { action: "If these are unsuitable: low molecular weight heparin followed by dabigatran or edoxaban, or low molecular weight heparin with warfarin", claims: ["CV-DVT-001"] },
    ],
    definitive: [
      { action: "Treat for at least 3 months. Provoked DVT: usually stop at 3 months if the provoking factor has gone. Unprovoked DVT: consider continuing, weighing recurrence against bleeding risk", claims: ["CV-DVT-001"] },
      { action: "Pregnancy: low molecular weight heparin, as DOACs and warfarin are avoided", claims: ["CV-DVT-020"] },
    ],
    escalation: [
      { action: "Symptomatic iliofemoral DVT for under 14 days, with good functional status, life expectancy of a year or more and low bleeding risk: consider catheter-directed thrombolysis", claims: ["CV-DVT-001"] },
      { action: "Anticoagulation contraindicated in proximal DVT: consider a temporary inferior vena cava filter", claims: ["CV-DVT-001"] },
    ],
  },
  reasoning: [
    { answer: "The calf pump and valves keep venous blood moving, and healthy endothelium and natural anticoagulants stop it clotting." },
    { answer: "Stasis, a clotting tendency or wall injury lets thrombus form in a calf vein and extend proximally." },
    { answer: "Outflow obstruction swells the leg; a fragment can embolise to the lungs; damaged valves cause long-term venous hypertension." },
    { answer: "A unilateral swollen, tender, warm leg in someone with a risk factor, or nothing at all until a pulmonary embolism." },
    { answer: "Cellulitis, ruptured Baker's cyst, calf muscle tear, superficial thrombophlebitis, lymphoedema, chronic venous disease." },
    { answer: "Breathlessness, chest pain, haemoptysis or collapse suggest embolism; a tense blue leg with poor perfusion threatens the limb." },
    { answer: "Estimate probability, confirm with ultrasound, anticoagulate to stop extension and embolism while the body clears the clot." },
    { answer: "Whether the clot was provoked, bleeding risk, renal function, pregnancy and active cancer." },
  ],
  twist: {
    change: "The same swollen leg appears in a 62-year-old man with no surgery, travel or immobility, who mentions 6 kg of weight loss and a change in bowel habit.",
    consequence: "This is an unprovoked DVT with symptoms pointing to an underlying cancer. Anticoagulation is the same at the start, but his symptoms need investigating and treatment is likely to continue beyond 3 months.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient recovering from hip surgery is at high risk of deep vein thrombosis.",
      prompt: "Use Virchow's triad.",
      keyPoints: ["Stasis from immobility and loss of the calf pump", "Vein wall injury from surgery near the femoral vein", "Hypercoagulable response to tissue injury", "Clot starts in valve pockets and extends"],
      model: "All three parts of Virchow's triad are present. Immobility removes the calf pump, so blood pools. Manipulating the limb injures the vein wall. Tissue injury triggers an acute-phase response that raises clotting factors. Thrombus forms in the valve pockets of the calf veins and can extend proximally.",
      rule: "Stasis, sticky blood, damaged wall.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old woman, two weeks after a caesarean section, has a swollen, tender left calf 4 cm larger than the right with pitting oedema.",
      prompt: "What is the likely diagnosis and the next test?",
      keyPoints: ["Puerperium is a hypercoagulable state", "Unilateral swelling over 3 cm with pitting", "DVT likely on the Wells score", "Proximal leg vein ultrasound"],
      model: "Deep vein thrombosis. Recent surgery, calf swelling over 3 cm and pitting oedema make DVT likely on the Wells score, so she needs a proximal leg vein ultrasound, with interim anticoagulation if it cannot be done promptly.",
      answerLabel: "Deep vein thrombosis",
      rule: "Likely on Wells: scan, do not rely on D-dimer.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old man has a slightly swollen calf after a long-haul flight. His Wells score is 1.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "D-dimer", why: "Correct. DVT is unlikely on the score, so a negative D-dimer excludes it without a scan." },
        { text: "Proximal leg vein ultrasound", why: "First test when DVT is likely, or when D-dimer is raised.", errorType: "sequencing" },
        { text: "CT pulmonary angiogram", why: "For suspected pulmonary embolism; he has no chest symptoms.", errorType: "application" },
        { text: "Thrombophilia screen", why: "Does not diagnose DVT and is not a first test.", errorType: "knowledge" },
        { text: "No test: reassure", why: "A low score alone does not exclude DVT.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "With a Wells score of 1 or less, D-dimer is the next step; ultrasound follows only if it is raised.",
      rule: "Unlikely: D-dimer. Likely: scan.",
    },
    q4: {
      kind: "management",
      stem: "A 60-year-old woman with normal renal function has a confirmed popliteal vein thrombosis after a knee replacement. She has no contraindications to any anticoagulant.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Apixaban for at least 3 months", why: "Correct. A DOAC is the usual first choice, and a provoked clot is treated for at least 3 months." },
        { text: "Aspirin for 3 months", why: "Antiplatelets do not treat venous thrombus.", errorType: "mechanism" },
        { text: "Compression stockings alone", why: "They do not stop extension or embolism.", errorType: "knowledge" },
        { text: "Apixaban for 2 weeks", why: "Too short: the minimum is 3 months.", errorType: "threshold" },
        { text: "Inferior vena cava filter", why: "Reserved for when anticoagulation cannot be given.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Anticoagulation prevents extension and embolism while fibrinolysis clears the clot. A provoked proximal DVT is usually treated for 3 months.",
      rule: "Proximal DVT: DOAC for at least 3 months.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old woman with knee osteoarthritis felt a sudden pain behind her knee while climbing stairs. Her calf is now swollen and there is bruising around the ankle below the malleolus.",
      lead: "Which diagnosis best fits the crescent of bruising?",
      options: [
        { text: "Ruptured Baker's cyst", why: "Correct. Synovial fluid and blood track down the calf, giving bruising at the ankle. A scan is still needed to exclude DVT." },
        { text: "Deep vein thrombosis", why: "Does not cause bruising at the ankle, although it must be excluded.", errorType: "discrimination" },
        { text: "Cellulitis", why: "Spreading erythema and fever would be expected, not sudden onset on exertion.", errorType: "discrimination" },
        { text: "Acute limb ischaemia", why: "The leg would be pale, cold and pulseless rather than swollen.", errorType: "mechanism" },
        { text: "Lymphoedema", why: "Chronic and painless, not sudden.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A ruptured popliteal cyst mimics DVT. Ultrasound distinguishes the two, and the two can coexist.",
      rule: "Sudden calf pain with ankle bruising in an arthritic knee: Baker's cyst, but scan.",
    },
  },
  levels: {
    "Stasis, hypercoagulability and vein wall injury": { beginner: "Slow blood, sticky blood or a damaged vein" },
    "Thrombus forms in a deep calf vein": { beginner: "A clot forms deep in the calf" },
    "Clot extends into the popliteal and femoral veins": { beginner: "The clot grows up the leg" },
    "Venous outflow is blocked and venous pressure rises": { beginner: "Blood cannot drain from the leg" },
    "Painful, swollen leg on one side": { beginner: "One sore, swollen leg" },
    "Pitting oedema, warmth, tenderness along the deep veins, distended superficial veins": { beginner: "Puffy, warm, tender leg with bulging surface veins" },
    "Raised D-dimer; vein will not compress on ultrasound": { beginner: "Blood test and scan show the clot" },
    "Pulmonary embolism": { beginner: "A piece of clot travels to the lungs" },
    "Post-thrombotic syndrome": { beginner: "The leg stays swollen and the skin can break down" },
  },
  enquiry: {
    opening: "Arterial clots form where flow is fast and the wall is diseased. Venous clots form where the wall looks normal and almost nothing is moving.",
    questions: [
      {
        question: "Why do venous clots start in the pockets behind valve cusps when the vein wall there is not visibly injured?",
        status: "emerging",
        answer: {
          beginner: "Blood swirls slowly in the little pockets behind the valves and runs low on oxygen. The vein lining there seems to react by becoming sticky, which starts a clot.",
          student: "Flow in valve sinuses is slow and recirculating, so oxygen tension falls. The proposed sequence is that hypoxic endothelium becomes activated, expresses adhesion molecules and recruits leucocytes and platelets that carry tissue factor, starting coagulation on an anatomically intact wall.",
          advanced: "This reframes the wall injury limb of Virchow's triad as endothelial activation rather than denudation, and links inflammation to thrombosis. Much of the supporting work is from animal models of venous stasis, and how closely these reproduce human valve-pocket thrombosis is uncertain.",
        },
        discriminate: "If hypoxia in the valve pocket is the trigger, restoring pulsatile flow through the pocket should prevent thrombus even when systemic coagulability is unchanged.",
        limits: "Direct observation of the earliest events in human veins is limited.",
        claims: ["CV-DVT-010"],
      },
      {
        question: "Should every clot confined to the calf veins be anticoagulated?",
        status: "debated",
        answer: {
          beginner: "Small clots below the knee sometimes clear without treatment and sometimes grow. Doctors weigh the risk of growth against the risk of bleeding from treatment.",
          student: "Isolated distal DVT carries a lower risk of embolism than proximal DVT. Some services scan only the proximal veins and repeat the scan in those at higher risk; others scan the whole leg and treat or watch distal clots.",
          advanced: "The two strategies trade missed extending clots against overtreatment of clots that would have resolved. Which patients with distal clot benefit from treatment is not settled.",
        },
        discriminate: "Rates of extension and embolism in comparable patients managed with surveillance or with anticoagulation.",
        limits: "Described in outline only; no figures are given here.",
        claims: ["CV-DVT-010"],
      },
    ],
  },
  sources: [S.ng158, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-DVT-010", text: "Virchow's triad and risk factors; composition and site of origin of venous thrombi; proximal extension; mechanism of swelling; clinical features used in the Wells score; D-dimer and compression ultrasound; pulmonary embolism; post-thrombotic syndrome; differentials including ruptured Baker's cyst; proposed role of valve-pocket hypoxia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-DVT-001", text: "Two-level Wells score (DVT likely at 2 points or more); proximal leg vein ultrasound within 4 hours when likely, or D-dimer with interim anticoagulation and a scan within 24 hours; repeat scan at 6 to 8 days after a negative scan with a raised D-dimer; D-dimer first when unlikely; baseline bloods; no further cancer tests without symptoms or signs; apixaban or rivaroxaban first, else LMWH then dabigatran or edoxaban, or LMWH with a vitamin K antagonist; at least 3 months, longer considered if unprovoked; catheter-directed thrombolysis for selected iliofemoral DVT under 14 days; vena cava filter if anticoagulation is contraindicated.", source: "nice-ng158", locator: "Recommendations 1.1.1 to 1.9.5 (diagnosis, treatment, duration, thrombolysis, filters)", review: "unreviewed" },
    { id: "CV-DVT-020", text: "Same-day assessment for features of PE or a threatened limb; LMWH in pregnancy. Not in NICE NG158 and not yet checked against other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
