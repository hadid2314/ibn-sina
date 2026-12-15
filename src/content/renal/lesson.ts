/**
 * Renal chapter content: "Why does creatinine rise?"
 *
 * Content lives here, separate from rendering. Every paragraph that makes a
 * checkable statement lists the claim IDs it relies on (records live in
 * content/evidence.json; `npm run check:refs` cross-checks both directions).
 *
 * Editorial status: teaching draft. Not clinically reviewed. All patient
 * details are fictional and every number is illustrative.
 */

export type Level = "beginner" | "student" | "professional";
export type Path = "loss" | "obstruction";
export type PlateState = "healthy" | "loss" | "obstruction";
export type LinkKind =
  | "causation"
  | "compensation"
  | "inhibition"
  | "association"
  | "risk"
  | "diagnostic clue"
  | "unresolved hypothesis";

export type Para = { text: string; refs?: string[]; tex?: string };
export type Leveled = Record<Level, Para[]>;

export type Why = {
  kind: LinkKind;
  previous: string;
  link: string;
  consequence: string;
  conditions: string;
  exception?: string;
  refs?: string[];
  prerequisite?: { label: string; text: string };
};

export type Step = {
  id: string;
  anchor: string;
  principle: string;
  title: string;
  /** What the figure shows in this step, for the caption and text alternative. */
  plate: (path: Path | null) => PlateState;
  body: (path: Path | null) => Leveled;
  why: (path: Path | null) => Why;
  next: string;
};

export const levels: { id: Level; label: string }[] = [
  { id: "beginner", label: "Beginner" },
  { id: "student", label: "Medical student" },
  { id: "professional", label: "Professional" },
];

export const chapter = {
  slug: "renal",
  figure: "Plate I",
  question: "Why does creatinine rise?",
  observation:
    "A fictional adult arrives after two days of vomiting and diarrhoea, passing very little urine. Their blood creatinine is close to their usual value. By the next morning it has clearly risen. What changed first?",
  objectives: [
    "Point to where glomerular filtration happens and name the forces across the filter.",
    "Explain how severe fluid loss and downstream obstruction each lower net filtration pressure.",
    "Separate a rate (GFR, production) from an amount and from a concentration (serum creatinine).",
    "Predict why serum creatinine lags behind a fall in filtration.",
    "Say what a raised creatinine cannot tell you on its own.",
  ],
  prerequisites: ["Pressure pushes fluid from high to low", "Concentration is amount divided by volume"],
};

const healthy: Step = {
  id: "healthy",
  anchor: "step-healthy",
  principle: "Foundations",
  title: "The healthy filter",
  plate: () => "healthy",
  body: () => ({
    beginner: [
      {
        text: "Blood runs through a knot of tiny vessels that sits inside a cup at the start of each kidney tubule. Pressure in those vessels pushes water and small dissolved substances, creatinine among them, through the vessel wall into the cup.",
        refs: ["REN-GFR-001"],
      },
      {
        text: "Blood cells and most proteins stay in the blood. Only part of the fluid is pushed through; the rest of the blood flows on. “Filter” is a helpful first word, but the tubule later takes much back and adds some substances too.",
      },
    ],
    student: [
      {
        text: "The glomerulus is a tuft of capillaries inside Bowman’s capsule, fed by the afferent arteriole and drained by the efferent arteriole. Plasma water and small solutes cross the glomerular filtration barrier into Bowman’s space and flow on to the proximal tubule. Cells and most plasma proteins stay in the capillary.",
      },
      {
        text: "The volume filtered per minute by both kidneys is the glomerular filtration rate (GFR). It is a rate, not an amount. Capillary hydrostatic pressure pushes fluid out; Bowman’s space pressure and plasma protein (oncotic) pressure push back.",
        refs: ["REN-GFR-001", "REN-GFR-002"],
      },
    ],
    professional: [
      {
        text: "Filtration follows the Starling balance across the barrier. In words: the filtration rate equals the filtration coefficient times the hydrostatic pressure difference minus the oncotic pressure difference.",
        refs: ["REN-GFR-002"],
        tex: String.raw`\text{GFR} = K_f\,\big[(P_{GC} - P_{BS}) - \sigma(\pi_{GC} - \pi_{BS})\big]`,
      },
      {
        text: "K_f (mL/min per mm Hg) combines hydraulic permeability and filtering surface area. P_GC and P_BS are hydrostatic pressures in the glomerular capillary and Bowman’s space; π_GC and π_BS are oncotic pressures (π_BS is close to zero normally); σ is the reflection coefficient for protein. This chapter holds K_f and σ constant and treats each pressure as an average along the capillary.",
      },
    ],
  }),
  why: () => ({
    kind: "causation",
    previous: "Blood arrives through the afferent arteriole at a pressure set by the circulation and by the arterioles’ own resistance.",
    link: "Hydrostatic pressure in the glomerular capillaries exceeds the pressures opposing it, so fluid moves outward across the barrier.",
    consequence: "Filtrate collects in Bowman’s space and flows on into the proximal tubule.",
    conditions: "Adequate glomerular capillary pressure and an open outflow path.",
    exception: "Cells and most proteins are held back by the barrier itself, not by the pressure balance.",
    refs: ["REN-GFR-002"],
    prerequisite: {
      label: "What is oncotic pressure?",
      text: "Proteins dissolved in plasma cannot easily cross the filter. Their presence draws water towards the side they are on. That pull, measured as a pressure, is oncotic pressure.",
    },
  }),
  next: "Follow the mechanism",
};

const disturbance: Step = {
  id: "disturbance",
  anchor: "step-disturbance",
  principle: "Disturbance",
  title: "Change one thing",
  plate: (p) => p ?? "healthy",
  body: (p) =>
    p === "obstruction"
      ? {
          beginner: [
            {
              text: "Now imagine the drain is blocked much further down, for example where urine leaves the bladder. Urine backs up. Pressure builds in the tubes and then in the cup, pushing back against the fluid trying to come through the filter. Blood still flows in.",
              refs: ["REN-OBS-001"],
            },
            {
              text: "For the blood test to change, both kidneys, or a person’s only working kidney, need to be blocked. One healthy kidney can keep clearing creatinine on its own.",
              refs: ["REN-OBS-002"],
            },
          ],
          student: [
            {
              text: "With obstruction downstream, pressure in the collecting system rises and is transmitted back along the tubule to Bowman’s space. Higher hydrostatic pressure in Bowman’s space opposes filtration, so net filtration pressure falls even though blood keeps arriving.",
              refs: ["REN-OBS-001"],
            },
            {
              text: "A unilateral obstruction with a normal kidney on the other side may change serum creatinine little, because that kidney still clears creatinine. Bilateral obstruction, or obstruction of a solitary functioning kidney, is the setting in which this mechanism raises serum creatinine.",
              refs: ["REN-OBS-002"],
            },
          ],
          professional: [
            {
              text: "Early in obstruction, raised tubular luminal pressure narrows the gap between glomerular and tubular pressures, so single-nephron and total GFR fall. In the Starling terms above, P_BS has risen while P_GC is initially preserved.",
              refs: ["REN-OBS-001"],
            },
            {
              text: "Renal blood flow and vascular resistance change later in obstruction; this plate shows only the early, pressure-led state. Whether creatinine rises depends on how much functioning nephron mass is obstructed, which is why laterality matters.",
              refs: ["REN-OBS-002"],
            },
          ],
        }
      : {
          beginner: [
            {
              text: "After heavy fluid loss there is less blood to go round. At first the kidney’s small arteries adjust and keep filtering going. If the loss is severe enough, that rescue is not enough and less pressure pushes fluid through the filter.",
              refs: ["REN-PRE-001"],
            },
            { text: "A day of drinking a little less than usual does not do this. This plate shows a deliberately severe case." },
          ],
          student: [
            {
              text: "When renal perfusion falls, the afferent arteriole dilates and angiotensin II constricts the efferent arteriole. Together they hold glomerular capillary pressure up.",
              refs: ["REN-GFR-003"],
            },
            {
              text: "When hypovolaemia is severe enough to overwhelm these responses, glomerular capillary pressure falls and GFR falls with it. The plate shows that severe, decompensated state.",
              refs: ["REN-PRE-001"],
            },
          ],
          professional: [
            {
              text: "The review cited here describes autoregulation as effective down to a mean arterial pressure of about 70 mm Hg; below that, glomerular ultrafiltration pressure and GFR fall. Treat the figure as an approximate population threshold, not a bedside cut-off.",
              refs: ["REN-PRE-001"],
            },
            {
              text: "Afferent dilatation (supported by prostaglandins) and angiotensin II–mediated efferent constriction sustain P_GC. Medicines that blunt either arm, such as non-steroidal anti-inflammatory drugs (NSAIDs) or angiotensin-converting enzyme (ACE) inhibitors and angiotensin receptor blockers, narrow the margin. In Starling terms, P_GC has fallen while P_BS is unchanged.",
              refs: ["REN-GFR-003"],
            },
          ],
        },
  why: (p) =>
    p === "obstruction"
      ? {
          kind: "causation",
          previous: "Urine cannot leave, so fluid accumulates above the blockage.",
          link: "Pressure rises in the collecting system and is transmitted back along the tubule to Bowman’s space.",
          consequence: "The opposing pressure across the filter rises, so net filtration pressure falls.",
          conditions: "For serum creatinine to rise: both outflows blocked, or the outflow of a solitary functioning kidney.",
          exception: "Creatinine is not forced back from urine into blood. It accumulates because less is removed.",
          refs: ["REN-OBS-001", "REN-OBS-002"],
        }
      : {
          kind: "compensation",
          previous: "Circulating volume falls, so renal perfusion pressure falls.",
          link: "Afferent dilatation and efferent constriction keep glomerular pressure up, until they reach their limit.",
          consequence: "Beyond that limit glomerular capillary pressure falls, so the outward push across the filter is smaller.",
          conditions: "Severe or prolonged loss, or medicines that blunt the compensating responses.",
          exception: "With milder losses, compensation can keep GFR close to normal.",
          refs: ["REN-GFR-003", "REN-PRE-001"],
        },
  next: "See the consequence",
};

const filtration: Step = {
  id: "filtration",
  anchor: "step-filtration",
  principle: "Mechanism",
  title: "Filtration falls",
  plate: (p) => p ?? "healthy",
  body: () => ({
    beginner: [
      {
        text: "Either way, less fluid passes through the filter each minute. Creatinine travels with that fluid, so less creatinine leaves the blood each minute. Nothing has happened to the blood test yet.",
      },
    ],
    student: [
      {
        text: "Filtered load is GFR multiplied by plasma concentration. At the moment GFR falls, plasma creatinine has not yet changed, so the filtered load of creatinine falls in step with GFR.",
      },
      {
        text: "Creatinine is freely filtered and also secreted by the tubules, so urinary creatinine excretion is a little more than the filtered load.",
        refs: ["REN-CR-002"],
      },
    ],
    professional: [
      {
        text: "Both routes shrink net filtration pressure: fluid loss lowers P_GC, obstruction raises P_BS. With K_f held constant, GFR falls in proportion.",
        refs: ["REN-GFR-002"],
        tex: String.raw`\text{filtered load} = \text{GFR} \times P_{\text{Cr}}`,
      },
      {
        text: "Tubular secretion means creatinine clearance overestimates GFR, by about 10–20% in the cited chapter. That gap is a limit of the marker, not part of the disturbance.",
        refs: ["REN-CR-002"],
      },
    ],
  }),
  why: () => ({
    kind: "causation",
    previous: "Net filtration pressure falls.",
    link: "Less plasma water crosses the barrier each minute, and creatinine is carried with it.",
    consequence: "Less creatinine is removed from the blood per minute, although muscle keeps producing it.",
    conditions: "Plasma creatinine concentration has not yet had time to rise.",
    exception: "Tubular secretion continues, so removal does not fall exactly in proportion to GFR.",
    refs: ["REN-CR-002"],
  }),
  next: "Trace creatinine",
};

const creatinine: Step = {
  id: "creatinine",
  anchor: "step-creatinine",
  principle: "Mechanism",
  title: "Creatinine accumulates",
  plate: (p) => p ?? "healthy",
  body: () => ({
    beginner: [
      {
        text: "Creatinine is a waste product made in muscle, and muscles keep making it. If less is removed than is made, the extra builds up in the body and the level in the blood slowly climbs.",
        refs: ["REN-CR-001"],
      },
      {
        text: "That build-up takes hours to days, which is why an early blood test can look normal. Nothing flows backwards from the urine.",
        refs: ["REN-CR-003"],
      },
    ],
    student: [
      {
        text: "Creatinine comes from creatine and creatine phosphate in skeletal muscle, so production depends on muscle mass. When clearance falls, input exceeds removal and the amount in the body rises.",
        refs: ["REN-CR-001"],
      },
      {
        text: "As concentration rises, the filtered load rises again until removal matches production: a new steady state at a higher concentration. Serum creatinine therefore lags behind the fall in GFR, and a single value cannot say when filtration changed.",
        refs: ["REN-CR-003"],
      },
    ],
    professional: [
      {
        text: "With constant production G, distribution volume V and clearance K, concentration approaches a new steady state G/K exponentially, with time constant V/K. The lower the clearance, the slower the approach.",
        tex: String.raw`\frac{dC}{dt} = \frac{G - K\,C}{V}, \qquad C_{ss} = \frac{G}{K}, \qquad \tau = \frac{V}{K}`,
      },
      {
        text: "Production, distribution volume and tubular secretion all vary, so real courses differ from this model. Estimating equations for GFR assume a steady state and can mislead while creatinine is still changing.",
        refs: ["REN-CR-004", "REN-CR-003"],
      },
    ],
  }),
  why: () => ({
    kind: "causation",
    previous: "Less creatinine is removed per minute.",
    link: "Production continues, so input exceeds removal and the amount in the body rises.",
    consequence: "Plasma concentration rises gradually until the filtered load again matches production.",
    conditions: "Production and distribution volume roughly constant.",
    exception: "Low muscle mass, fluid accumulation or increased tubular secretion can blunt or delay the rise.",
    refs: ["REN-CR-001", "REN-CR-004"],
    prerequisite: {
      label: "Amount, concentration and rate",
      text: "An amount is how much there is (micromol). A concentration is amount per volume (micromol/L), which is what a blood test reports. A rate is change per unit time (mL/min for GFR, micromol/hour for production). Mixing them up is the commonest source of confusion in this chapter.",
    },
  }),
  next: "Compare the two routes",
};

const compare: Step = {
  id: "compare",
  anchor: "step-compare",
  principle: "Mechanism",
  title: "Two routes, one result",
  plate: (p) => p ?? "healthy",
  body: () => ({
    beginner: [
      {
        text: "Switch between the three pictures. In fluid loss, less pressure pushes from the blood side. In obstruction, more pressure pushes back from the urine side. Both mean less creatinine is filtered, so both can end with the same raised blood test.",
      },
    ],
    student: [
      {
        text: "Reduced perfusion lowers glomerular capillary pressure; obstruction raises Bowman’s space pressure. Both shrink net filtration pressure, lower GFR and, given time, raise serum creatinine. The blood result alone cannot tell you which happened.",
        refs: ["REN-GFR-002"],
      },
    ],
    professional: [
      {
        text: "Both disturbances act on the hydrostatic term of the Starling balance from opposite sides. The common pathway, reduced clearance with continued production, converges on the same serum marker, which is why aetiology needs history, examination, urine output, urinalysis and imaging rather than the creatinine value.",
        refs: ["REN-GFR-002", "REN-CR-003"],
      },
    ],
  }),
  why: () => ({
    kind: "diagnostic clue",
    previous: "Two different forces change.",
    link: "Each lowers net filtration pressure and so the clearance of creatinine.",
    consequence: "The same concentration change appears in the blood, later.",
    conditions: "Production roughly constant; enough nephron mass affected.",
    exception: "The pattern of other findings, not creatinine, distinguishes them.",
    refs: ["REN-GFR-002"],
  }),
  next: "Test my reasoning",
};

export const steps: Step[] = [healthy, disturbance, filtration, creatinine, compare];

export const plateCaptions: Record<PlateState, { title: string; force: string; alt: string }> = {
  healthy: {
    title: "Glomerular filtration",
    force: "Outward push from capillary pressure exceeds the pressures opposing it.",
    alt: "Schematic renal corpuscle. Blood enters through the afferent arteriole at the upper left, loops through the glomerular capillaries inside Bowman’s capsule and leaves through the narrower efferent arteriole at the upper right. Red blood-cell markers stay inside the vessels. Teal filtrate markers cross the capillary wall into the urinary space and flow out through the proximal tubule at the lower right.",
  },
  loss: {
    title: "Reduced perfusion (severe)",
    force: "Changed force: capillary pressure, the outward push, is lower.",
    alt: "The same renal corpuscle after severe fluid loss. Fewer blood markers flow through the vessels, the outward pressure arrows are shorter, and fewer teal filtrate markers cross into the urinary space.",
  },
  obstruction: {
    title: "Obstructed outflow (early)",
    force: "Changed force: Bowman’s space pressure, the push back, is higher.",
    alt: "The same renal corpuscle with a blockage far downstream, outside the field of view. Blood keeps flowing. Arrows in the tubule and urinary space point back towards the capillaries, showing raised pressure opposing filtration. Fewer teal filtrate markers cross the barrier.",
  },
};

/** Qualitative force balance, arbitrary units. Not measurements. */
export const forces: Record<PlateState, { push: number; back: number; pull: number }> = {
  healthy: { push: 10, back: 2.5, pull: 4 },
  loss: { push: 7.5, back: 2.5, pull: 4 },
  obstruction: { push: 10, back: 5, pull: 4 },
};

export const commonCaption =
  "Both abnormal states shrink net filtration pressure. Less creatinine is filtered each minute; the rise in the blood comes later.";

/* ---------- Fictional case ---------- */

export const caseStudy = {
  anchor: "case",
  label: "Fictional teaching case",
  name: "Alex",
  intro:
    "Alex is a fictional 46-year-old delivery driver with no known kidney disease. After two days of vomiting and diarrhoea Alex feels light-headed on standing and has passed very little urine since yesterday.",
  results: [
    { when: "Routine test, last year", value: 78 },
    { when: "Admission, day 1", value: 84 },
    { when: "Next morning, day 2", value: 141 },
  ],
  unit: "micromol/L",
  note: "Illustrative values, invented for teaching. Not patient data.",
  prompt: "On admission Alex was almost certainly filtering less than usual. Why did the first blood result look almost normal? Answer in your own words before you look.",
  model: [
    { text: "Filtration fell first. Creatinine kept being made in muscle, but less was removed each minute, so it started to accumulate." },
    {
      text: "A blood test measures concentration. It takes hours to days for enough creatinine to build up in body water to change the concentration clearly, so the admission sample was taken before the rise had shown.",
      refs: ["REN-CR-003"],
    },
  ],
  selfCheck: [
    "I separated the filtration rate from the concentration in the blood.",
    "I said that production continued.",
    "I said that accumulation takes time.",
    "I did not say creatinine moved backwards from urine into blood.",
  ],
  guidance: [
    {
      text: "The rise from 84 to 141 micromol/L within a day meets one of the creatinine criteria in NICE NG148 recommendation 1.3.1 for detecting acute kidney injury: a rise of 26 micromol/litre or more within 48 hours.",
      refs: ["REN-AKI-001"],
    },
    {
      text: "This is a selection. Recommendation 1.3.1 also includes a 50% or greater rise within 7 days, urine output criteria with different durations for adults and for children and young people, and an estimated GFR (eGFR) criterion for children and young people only. Meeting a criterion does not identify the cause.",
      refs: ["REN-AKI-002"],
    },
  ],
  guidanceLink: "https://www.nice.org.uk/guidance/ng148/chapter/Recommendations",
  checked: "2026-12-15",
};

/* ---------- Mass balance ---------- */

export const massBalance = {
  anchor: "mass-balance",
  title: "A bucket with a tap and a drain",
  intro:
    "Muscle is the tap: it adds creatinine at a fairly steady rate. The kidneys are the drain. Change either and watch the level. The amount rises only while input exceeds removal.",
  assumptions: [
    { text: "Illustrative teaching model. Not a clinical calculator; do not use it for any real person." },
    { text: "One well-mixed compartment of 42 L (roughly total body water for a 70 kg adult). Volume does not change." },
    { text: "Production is constant at the chosen setting. Clearance falls instantly at hour 12 and then stays fixed." },
    {
      text: "Removal per hour = clearance × concentration. Tubular secretion, non-renal loss, changing muscle mass and fluid shifts are ignored, although all of them change real courses.",
      refs: ["REN-CR-004"],
    },
    { text: "Arithmetic: explicit steps of 0.25 hours; the amount is never allowed below zero." },
  ],
};

/* ---------- Easy to confuse ---------- */

export const confusables = {
  anchor: "confusables",
  title: "Three findings that are easy to confuse",
  intro:
    "In obstruction you will meet three words in the same conversation. They measure different things and cannot stand in for one another.",
  items: [
    {
      term: "Serum creatinine",
      what: "A filtration marker. A concentration in blood that rises when clearance falls and production carries on.",
      cannot: "It cannot say why clearance fell, or when.",
      refs: ["REN-CR-003"],
    },
    {
      term: "Urine albumin:creatinine ratio (ACR)",
      what: "Albumin in a urine sample relative to creatinine in the same sample, which corrects for how concentrated the urine is. It detects albumin leaking through a damaged filter.",
      cannot: "It is not a measure of filtration rate. NICE NG203 uses it to detect and categorise albuminuria (A1 under 3, A2 3 to 30, A3 over 30 mg/mmol).",
      refs: ["REN-ACR-001"],
    },
    {
      term: "Hydronephrosis",
      what: "An imaging description: the renal pelvis and calyces are dilated.",
      cannot: "It describes anatomy, not function. It does not by itself tell you how much filtration has fallen.",
      refs: ["REN-HYD-001"],
    },
  ],
};

/* ---------- Practice ---------- */

export type Option = { text: string; correct?: boolean; feedback: string };
export type Question = { id: string; prompt: string; options: Option[]; explain: string; refs?: string[] };

export const practice: Question[] = [
  {
    id: "q-pressure",
    prompt: "In early bilateral ureteric obstruction, which pressure at the glomerulus changes first?",
    options: [
      {
        text: "Hydrostatic pressure in Bowman’s space rises",
        correct: true,
        feedback: "Right. Back-pressure travels up the tubule to Bowman’s space and opposes filtration while blood still arrives.",
      },
      {
        text: "Glomerular capillary pressure falls",
        feedback: "That is the fluid-loss route. In early obstruction blood still arrives; the link that fails is between the blockage and the capsule, on the urine side.",
      },
      {
        text: "Plasma oncotic pressure rises",
        feedback: "A blockage in the urinary tract does not change plasma protein concentration. Look at the side of the filter where the pressure builds.",
      },
      {
        text: "Creatinine is pushed back from urine into blood",
        feedback: "No reverse flow is needed. Creatinine rises because less is removed while production continues.",
      },
    ],
    explain: "Obstruction raises the opposing pressure; fluid loss lowers the driving pressure.",
    refs: ["REN-OBS-001", "REN-GFR-002"],
  },
  {
    id: "q-order",
    prompt: "Filtration suddenly falls. Which order of events fits the mechanism?",
    options: [
      {
        text: "GFR falls, then less creatinine is filtered per minute, then creatinine accumulates, then the blood level is seen to rise",
        correct: true,
        feedback: "Right. The rate changes at once; the concentration follows over hours to days.",
      },
      {
        text: "The blood level rises, then GFR falls",
        feedback: "This makes the marker the cause. The blood level reports on clearance; it does not lower it.",
      },
      {
        text: "GFR falls, then the blood level jumps straight to its new value",
        feedback: "This skips the time needed to accumulate. Concentration approaches the new level gradually.",
      },
      {
        text: "Muscle makes more creatinine, then the blood level rises",
        feedback: "This confuses production with clearance. In this case production has not changed; removal has.",
      },
    ],
    explain: "A rate changes first; an amount and its concentration change later.",
    refs: ["REN-CR-003"],
  },
  {
    id: "q-interpret",
    prompt: "A fictional adult’s serum creatinine is 40 micromol/L higher than a result two days earlier. What can you conclude?",
    options: [
      {
        text: "It meets one NICE creatinine criterion for detecting acute kidney injury, but the cause is not yet known",
        correct: true,
        feedback: "Right. A rise of 26 micromol/litre or more within 48 hours is one detection criterion. Finding the cause needs more information.",
      },
      {
        text: "They are dehydrated",
        feedback: "That assumes the fluid-loss route. Obstruction and other causes can produce the same rise.",
      },
      {
        text: "They have a urinary tract obstruction",
        feedback: "That assumes the obstruction route. You would need history, examination and imaging to show it.",
      },
      {
        text: "Their kidneys are leaking albumin",
        feedback: "That confuses a filtration marker with albuminuria. A urine ACR measures albumin leak; creatinine does not.",
      },
    ],
    explain: "The same rise can come from different mechanisms.",
    refs: ["REN-AKI-001", "REN-ACR-001"],
  },
];

export const transfer = {
  label: "Fictional transfer case",
  text: "Ruth is a fictional 84-year-old with very low muscle mass who is admitted unable to pass urine because of bladder outlet obstruction. Her creatinine is 92 micromol/L. Her usual value is 55 micromol/L. (Illustrative values.)",
  prompt: "Why might her creatinine understate how much filtration has fallen, and what would you want to measure or know next?",
  model: [
    {
      text: "Low muscle mass means low production, so the same fall in clearance produces a smaller rise in concentration, and the value can sit inside a population reference range. Compare with her own baseline rather than the range.",
      refs: ["REN-CR-001"],
    },
    {
      text: "Bladder outlet obstruction affects both kidneys at once, so the obstruction route can raise creatinine. Useful next information includes repeat creatinine to see the trend, urine output, a bladder scan and kidney imaging for dilatation. This is a reasoning exercise, not a management plan.",
      refs: ["REN-OBS-002"],
    },
  ],
};

/* ---------- Discovery ---------- */

export const discovery = {
  anchor: "discovery",
  title: "Can a blood test lag behind an injury?",
  established: {
    text: "Serum creatinine rises only after a substantial fall in GFR, and can lag it by hours to days. Production, distribution volume and tubular secretion all shape the curve.",
    refs: ["REN-CR-003", "REN-CR-004"],
  },
  proposed: {
    text: "One group proposes following urine biochemistry, including urine creatinine concentration, to catch falling function earlier. This is the authors’ proposed approach, not established UK practice.",
    refs: ["REN-PROP-001"],
  },
  open: "Imagine two people whose filtration falls by the same proportion at the same moment. One has much less muscle. What observation would tell you whether their creatinine curves differ because of production or because of volume? What might make that observation ambiguous?",
};
