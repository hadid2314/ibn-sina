import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Urticaria. Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const urticaria: TopicPage = {
  slug: "urticaria",
  vignette: {
    text:
      "A 31-year-old woman has had crops of intensely itchy, raised, pale-centred red patches on her trunk and thighs most days for three months. Each patch lasts a few hours and then vanishes without leaving a mark, while new ones appear elsewhere. Twice her lips have swollen overnight and settled by the next evening. She has never had trouble breathing or felt faint. She cannot link the episodes to any food, and she takes ibuprofen for period pain. She is otherwise well.",
    question: "Why do the patches come and go within hours, and why is searching for a food allergy unlikely to help?",
    reveal:
      "Weals, with episodes of deeper swelling, recurring for more than six weeks. Mast cells in the skin release histamine, which makes small vessels leak plasma into the dermis and stimulates itch nerves; the fluid is reabsorbed within hours, so each lesion is short-lived and leaves normal skin. When it continues for months with no consistent trigger the cause is usually internal, often autoimmune, not an allergy to something external. Treatment is a regular non-sedating antihistamine, increased if needed, and avoiding aggravators such as ibuprofen.",
  },
  summary: {
    beginner:
      "Urticaria, also called hives or nettle rash, is an itchy rash of raised patches that appear suddenly, move around and fade within hours. Cells in the skin release histamine, which makes tiny blood vessels leak fluid. A short episode often follows an infection, a medicine or an allergy. When it lasts for months there is usually no outside cause to find. Antihistamine tablets control it. Swelling of the throat, wheeze or faintness with hives is an emergency.",
    student:
      "Urticaria is characterised by weals (hives), angio-oedema or both. A weal is a superficial dermal swelling, itchy, with a pale centre and surrounding flare, lasting under 24 hours and leaving no mark. Angio-oedema is deeper swelling of the dermis, subcutis or submucosa (lips, eyelids, tongue, genitals), more painful than itchy, lasting up to a few days. Acute urticaria lasts under six weeks: triggers include viral infection, drugs (penicillins, non-steroidal anti-inflammatory drugs (NSAIDs), opioids), foods and stings, and many cases have no identified cause. Chronic urticaria lasts six weeks or more and is spontaneous (often autoimmune) or inducible (dermographism, cold, pressure, heat, exercise or sweating (cholinergic), sun, water). Diagnosis is clinical; acute urticaria needs no tests unless allergy is suspected from the history, and chronic urticaria needs only limited tests. Treatment: avoid triggers and aggravators, a regular non-sedating H1 antihistamine with the dose increased if needed, a short course of oral corticosteroid for severe episodes, and specialist treatment such as omalizumab for resistant disease. Urticaria with airway, breathing or circulatory compromise is anaphylaxis and is treated with intramuscular adrenaline.",
    advanced:
      "Mast cell activation may be IgE-mediated (type I allergy), autoimmune (IgG against the high-affinity IgE receptor or IgE itself, or IgE against self-antigens), or direct (opioids, contrast media, physical stimuli). NSAIDs aggravate urticaria pharmacologically by shunting arachidonic acid to leukotrienes, not by allergy. Angio-oedema without weals follows a different, bradykinin-driven pathway (angiotensin-converting enzyme (ACE) inhibitors, hereditary C1 inhibitor deficiency) that does not respond to antihistamines, corticosteroids or adrenaline. Weals lasting over 24 hours that burn and leave bruising suggest urticarial vasculitis.",
  },
  normal: {
    beginner: "Mast cells sit around the small blood vessels of the skin as guards. When they sense a threat they release histamine, which briefly makes vessels widen and leak so that defences can reach the area.",
    student:
      "Dermal mast cells carry IgE on high-affinity receptors. Cross-linking of IgE by antigen causes degranulation, releasing preformed histamine and tryptase and generating leukotrienes and prostaglandins. Histamine acts on H1 receptors on endothelium (vasodilatation and increased permeability of post-capillary venules) and on sensory nerves (itch and the axon-reflex flare).",
    advanced: "Mast cells also degranulate in response to complement fragments, neuropeptides and certain drugs through non-IgE receptors, which is why not all urticaria is allergy.",
  },
  keyPoints: [
    "A weal is itchy, lasts under 24 hours and leaves normal skin; lesions that last longer, burn or bruise are not ordinary urticaria.",
    "Under six weeks is acute; six weeks or more is chronic, which is rarely due to an external allergen.",
    "Treat with a regular non-sedating antihistamine and increase the dose before adding other drugs.",
    "Airway swelling, wheeze or hypotension with urticaria is anaphylaxis: intramuscular adrenaline.",
    "Angio-oedema without weals: think ACE inhibitor or C1 inhibitor deficiency; antihistamines will not work.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Allergen, infection, drug, physical stimulus or autoantibody",
      why: {
        beginner: "Something sets off the mast cells: an infection, a medicine, a food, pressure or cold on the skin, or the body's own antibodies. Often no trigger is found.",
        student: "Acute: viral infection, drugs, food, stings, contact. Chronic spontaneous: autoimmunity in a large proportion, with aggravation by NSAIDs, stress, infection and heat. Chronic inducible: a specific reproducible physical stimulus.",
      },
      claims: ["SK-URT-010"],
    },
    {
      id: "mast",
      kind: "process",
      label: "Dermal mast cells degranulate",
      from: [{ id: "trigger", verb: "activates mast cells, which", type: "causes" }],
      why: {
        beginner: "The mast cells burst open and release their stored chemicals into the skin.",
        student: "IgE cross-linking by allergen, autoantibodies against the IgE receptor, or direct activation by drugs and physical stimuli. Degranulation is rapid, which explains onset within minutes in allergic urticaria.",
      },
      claims: ["SK-URT-010"],
    },
    {
      id: "histamine",
      kind: "process",
      label: "Histamine dilates vessels, makes them leak and stimulates itch nerves",
      from: [{ id: "mast", verb: "release", type: "causes" }],
      predict: "Plasma leaks into the upper dermis and is then reabsorbed. How long should each lesion last, and what will the skin look like afterwards?",
      why: {
        beginner: "Histamine widens small vessels and opens gaps in their walls, so watery fluid seeps into the skin. It also triggers the nerves that signal itch.",
        student: "H1 receptor activation on post-capillary venules causes plasma extravasation; the axon reflex spreads vasodilatation as the flare. Leukotrienes and other mediators contribute, which is why antihistamines do not control every case.",
      },
      claims: ["SK-URT-010"],
    },
    {
      id: "weal",
      kind: "sign",
      label: "Weals: raised, pale-centred, migratory, gone within 24 hours",
      from: [{ id: "histamine", verb: "in the upper dermis produces", type: "causes" }],
      why: {
        beginner: "Raised, smooth patches with a pale middle and red surround appear, change shape and fade within hours as the fluid drains away. The skin underneath is unharmed.",
        student: "Dermal oedema compresses vessels centrally (pallor) with surrounding erythema. Because there is no epidermal change or vessel damage, lesions resolve without scale, bruising or pigmentation.",
      },
      claims: ["SK-URT-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Intense itch, often worse in the evening and with heat",
      from: [{ id: "histamine", verb: "acting on sensory nerves causes", type: "causes" }],
      why: {
        beginner: "The itch can be severe enough to stop sleep. People tend to rub rather than scratch, so scratch marks are uncommon.",
        student: "Histamine-sensitive C fibres signal itch. Sleep loss and effects on work and mood are the main burden of chronic disease.",
      },
      claims: ["SK-URT-010"],
    },
    {
      id: "angio",
      kind: "sign",
      label: "Angio-oedema: deeper swelling of lips, eyelids, tongue",
      from: [{ id: "histamine", verb: "in the deep dermis and submucosa produces", type: "causes" }],
      why: {
        beginner: "When the leak is deeper, soft tissues such as the lips and eyelids swell. This feels tight or painful more than itchy and takes a day or two to settle.",
        student: "Deeper tissue has fewer itch fibres and drains more slowly. With weals it is mast cell-mediated; without weals consider bradykinin-mediated causes.",
      },
      claims: ["SK-URT-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Usually no tests; limited bloods in chronic disease",
      from: [{ id: "weal", verb: "if persistent or atypical is assessed by", type: "reveals" }],
      why: {
        beginner: "The diagnosis is made from the story and the look of the rash. A few blood tests are done only when it lasts a long time or looks unusual.",
        student: "Chronic: full blood count and an inflammatory marker, with thyroid function and autoantibodies where indicated. Allergy testing only when the history suggests a specific trigger. Complement C4 and C1 inhibitor for angio-oedema without weals; skin biopsy if urticarial vasculitis is suspected. Serum tryptase after suspected anaphylaxis.",
      },
      claims: ["SK-URT-010", "SK-URT-020"],
    },
    {
      id: "anaphylaxis",
      kind: "complication",
      label: "Anaphylaxis or airway obstruction",
      from: [
        { id: "mast", verb: "if systemic causes", type: "risk" },
        { id: "angio", verb: "of the tongue or larynx causes", type: "risk" },
      ],
      why: {
        beginner: "If mast cells throughout the body fire at once, the throat can swell, the chest tightens and blood pressure falls. This is life-threatening and needs adrenaline.",
        student: "Systemic mediator release causes laryngeal oedema, bronchospasm and distributive shock. Urticaria is one feature of anaphylaxis but most urticaria never progresses to it.",
      },
      claims: ["SK-URT-010"],
    },
  ],
  mindMap: [
    { label: "Acute triggers", items: ["Viral infection", "Penicillins and other drugs", "NSAIDs and opioids", "Foods (nuts, shellfish, egg)", "Insect stings", "Latex", "Often none found"] },
    { label: "Chronic spontaneous", items: ["Autoimmune", "Associated thyroid autoimmunity", "Aggravated by NSAIDs, stress, infection, heat"] },
    { label: "Chronic inducible", items: ["Dermographism", "Cold", "Delayed pressure", "Cholinergic (heat, exercise)", "Solar", "Aquagenic"] },
    { label: "Angio-oedema without weals", items: ["ACE inhibitors", "Hereditary C1 inhibitor deficiency", "Acquired C1 inhibitor deficiency"] },
    { label: "Treatment", items: ["Trigger avoidance", "Non-sedating antihistamine", "Higher antihistamine dose", "Short oral corticosteroid course", "Montelukast", "Omalizumab", "Ciclosporin"] },
    { label: "Not urticaria", items: ["Urticarial vasculitis", "Erythema multiforme", "Bullous pemphigoid (early)", "Scabies", "Mastocytosis", "Papular urticaria (insect bites)"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy raised rash that comes and goes and moves from place to place", node: "weal", presents: ["skin-rash-acute-and-chronic", "pruritus"], claims: ["SK-URT-010"] },
      { text: "Swelling of the lips, eyelids, hands or genitals", node: "angio", presents: ["facial-periorbital-swelling"] },
      { text: "Onset minutes after a food, drug or sting, or days into a viral illness", node: "trigger", presents: ["allergy-allergic-reaction"] },
      { text: "Throat tightness, hoarse voice, wheeze, faintness (emergency)", node: "anaphylaxis", presents: ["anaphylaxis-presentation", "wheeze", "stridor"] },
    ],
    signs: [
      { text: "Smooth, raised, pale-centred weals with a red flare, of varying size and shape, that blanch", node: "weal" },
      { text: "Linear weals where the skin is stroked (dermographism)", node: "mast" },
      { text: "Non-pitting swelling of lips or eyelids", node: "angio" },
      { text: "Often normal skin at the time of the consultation", node: "weal" },
    ],
    labs: [
      { text: "Blood tests usually normal; thyroid autoantibodies in some people with chronic spontaneous urticaria", node: "tests" },
      { text: "Low C4 in C1 inhibitor deficiency; raised tryptase after anaphylaxis", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination: duration of individual lesions, triggers, drugs, angio-oedema, systemic symptoms; photographs taken by the patient",
        shows: {
          beginner: "How long each patch lasts and what sets it off, which is usually enough to make the diagnosis.",
          student: "Weals under 24 hours without residual marks confirm urticaria; timing separates acute from chronic; a reproducible stimulus identifies inducible types; airway, breathing or circulatory features identify anaphylaxis.",
        },
        node: "weal",
        claims: ["SK-URT-010", "SK-URT-020"],
      },
      { test: "No routine tests in acute urticaria or in mild chronic urticaria that responds to antihistamine", shows: "Tests rarely change management and can mislead.", node: "tests", claims: ["SK-URT-001"] },
    ],
    confirmatory: [
      { test: "Chronic urticaria that is severe or not responding: full blood count, an inflammatory marker, thyroid function and thyroid autoantibodies", shows: "Associated autoimmune disease, infection or inflammation.", node: "tests", claims: ["SK-URT-020"] },
      { test: "Specific IgE or skin-prick testing only when the history points to an allergen", shows: "Sensitisation that fits the story; indiscriminate panels give false positives.", node: "trigger", claims: ["SK-URT-020"] },
      { test: "Provocation tests for inducible urticaria (stroking the skin, ice cube, exercise)", shows: "Reproduction of weals by the suspected stimulus.", node: "mast", claims: ["SK-URT-020"] },
    ],
    definitive: [
      { test: "Skin biopsy when weals last over 24 hours, are painful or leave bruising", shows: "Leucocytoclastic vasculitis in urticarial vasculitis.", node: "weal", claims: ["SK-URT-020"] },
      { test: "Complement C4 and C1 inhibitor level and function for angio-oedema without weals", shows: "Hereditary or acquired C1 inhibitor deficiency.", node: "angio", claims: ["SK-URT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Anaphylaxis (airway, breathing or circulation compromise): call for help, lie the patient flat, give intramuscular adrenaline 500 micrograms (0.5 mL of 1 in 1000) into the anterolateral thigh in an adult, repeated after 5 minutes if no better, with high-flow oxygen and intravenous fluids", claims: ["SK-URT-020"] },
      { action: "Stop a suspected causative drug; stop an ACE inhibitor in anyone with angio-oedema", claims: ["SK-URT-020"] },
    ],
    firstLine: [
      { action: "Regular non-sedating H1 antihistamine (for example cetirizine, loratadine or fexofenadine), taken daily for up to 6 weeks, then for 3 to 6 months if symptoms are likely to persist or recur", claims: ["SK-URT-001"] },
      { action: "Identify and avoid triggers and aggravators: NSAIDs, opioids, alcohol, overheating, tight clothing, and the specific stimulus in inducible urticaria", claims: ["SK-URT-020"] },
      { action: "Explain that acute urticaria usually settles within days to weeks, that chronic urticaria is not usually an allergy and tends to remit with time, and when to call 999", claims: ["SK-URT-020"] },
    ],
    definitive: [
      { action: "If not controlled: increase the dose of the non-sedating antihistamine (up to four times the standard dose is widely used, outside the licence) before adding other drugs", claims: ["SK-URT-001"] },
      { action: "Severe acute urticaria or a flare: a short course (up to 7 days) of oral corticosteroid alongside the antihistamine; avoid long-term corticosteroids", claims: ["SK-URT-001", "SK-URT-020"] },
      { action: "A sedating antihistamine at night or montelukast may be added on clinical judgement", claims: ["SK-URT-001", "SK-URT-020"] },
    ],
    escalation: [
      { action: "Refer to dermatology or immunology if chronic urticaria is not controlled on optimised antihistamine: omalizumab, then ciclosporin, are specialist options", claims: ["SK-URT-001", "SK-URT-020"] },
      { action: "Refer to allergy services after anaphylaxis or when a specific allergen is suspected; consider an adrenaline auto-injector with training", claims: ["SK-URT-020"] },
      { action: "Suspected C1 inhibitor deficiency or urticarial vasculitis: specialist referral; acute hereditary angio-oedema attacks are treated with C1 inhibitor concentrate or icatibant", claims: ["SK-URT-001", "SK-URT-020"] },
    ],
  },
  reasoning: [
    { answer: "Mast cells around dermal vessels release histamine when triggered, producing a brief local increase in blood flow and vessel permeability." },
    { answer: "Mast cells are activated inappropriately, by allergen-bound IgE, autoantibodies, drugs or physical stimuli, and release histamine and other mediators." },
    { answer: "Plasma leaks into the dermis (weals) or deeper tissue (angio-oedema) with itch; systemic release causes anaphylaxis." },
    { answer: "Itchy migratory weals that each last hours and leave no trace, sometimes with swelling of lips and eyelids; the skin may be clear when examined." },
    { answer: "Urticarial vasculitis, erythema multiforme, early bullous pemphigoid, scabies, insect bites, viral exanthem, mastocytosis; for isolated angio-oedema, ACE inhibitors and C1 inhibitor deficiency." },
    { answer: "Stridor, hoarseness, tongue swelling, wheeze, hypotension or collapse (anaphylaxis); weals lasting more than 24 hours with bruising, fever or joint pain." },
    { answer: "Block the main mediator with a regular non-sedating H1 antihistamine, remove triggers, increase the dose before adding drugs, and reserve corticosteroids for short courses." },
    { answer: "Duration over six weeks (stop looking for an allergen), angio-oedema without weals (different pathway), lesion duration over 24 hours (biopsy), and any systemic compromise (adrenaline)." },
  ],
  twist: {
    change: "A 64-year-old man taking ramipril for two years has recurrent swelling of his tongue and lips with no itch and no weals at any time.",
    consequence: "Angio-oedema without weals points to a bradykinin-mediated cause, here the ACE inhibitor, which can cause it even after years of use. Antihistamines and corticosteroids are unreliable; the drug is stopped for life and the airway is watched closely.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an individual urticarial weal disappears within hours and leaves normal skin.",
      prompt: "What is in the weal, and what has not been damaged?",
      keyPoints: ["Mast cell histamine release", "Transient increase in venule permeability", "Plasma, not cells or blood, leaks into the dermis", "Fluid is reabsorbed; no epidermal or vessel wall damage"],
      model: "Histamine from mast cells transiently opens gaps in post-capillary venules, so plasma leaks into the upper dermis and forms a weal. Histamine is cleared quickly, the vessels reseal and the fluid drains through lymphatics and veins. Because the epidermis and vessel walls are not damaged and red cells have not escaped, there is no scale, bruise or pigmentation afterwards.",
      rule: "Weals are fluid, so they come and go.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman has had itchy weals for four months. Unlike earlier episodes, the current lesions last two to three days, burn rather than itch and fade to leave brownish bruise-like marks. She has aching joints.",
      prompt: "What should be suspected, and which test confirms it?",
      keyPoints: ["Lesions last over 24 hours", "Burning or pain rather than itch", "Residual bruising or pigmentation", "Skin biopsy"],
      model: "Urticarial vasculitis, a small vessel vasculitis that mimics urticaria. A skin biopsy of a fresh lesion shows leucocytoclastic vasculitis, and she needs assessment for an associated connective tissue disease.",
      answerLabel: "Urticarial vasculitis",
      rule: "Weals that last days and bruise need a biopsy.",
    },
    q3: {
      kind: "management",
      stem: "A 28-year-old man has had daily itchy weals for ten weeks with no identifiable trigger. He is otherwise well, takes no medicines and has had no angio-oedema.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "A regular non-sedating oral antihistamine", why: "Correct. First-line treatment for chronic spontaneous urticaria, taken daily." },
        { text: "A long course of oral prednisolone", why: "Long-term corticosteroids cause harm; short courses are for severe flares only.", errorType: "sequencing" },
        { text: "Topical hydrocortisone to the weals", why: "Weals are transient dermal oedema; topical steroid does not help.", errorType: "mechanism" },
        { text: "A wide food-allergy blood panel and an exclusion diet", why: "Chronic urticaria is rarely caused by food allergy; panels give misleading positives.", errorType: "application" },
        { text: "Chlorphenamine three times daily long term", why: "A sedating antihistamine impairs alertness and is not the first choice for regular use.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Start a non-sedating H1 antihistamine daily; if control is incomplete, increase the dose before adding other agents.",
      rule: "Chronic urticaria: daily non-sedating antihistamine first.",
    },
    q4: {
      kind: "management",
      stem: "A 19-year-old develops widespread weals five minutes after eating a meal containing peanuts. Her voice becomes hoarse, she is wheezy and her blood pressure is 82/48 mmHg.",
      lead: "What is the most appropriate immediate treatment?",
      options: [
        { text: "Intramuscular adrenaline", why: "Correct. Airway, breathing and circulatory compromise with urticaria is anaphylaxis." },
        { text: "Oral cetirizine", why: "Antihistamines treat skin symptoms only and do not reverse airway obstruction or shock.", errorType: "application" },
        { text: "Intravenous hydrocortisone", why: "Slow in onset and not a first-line treatment for anaphylaxis.", errorType: "sequencing" },
        { text: "Nebulised salbutamol alone", why: "May help wheeze as an adjunct but does not treat laryngeal oedema or hypotension.", errorType: "sequencing" },
        { text: "Intravenous adrenaline bolus by the first responder", why: "Intravenous adrenaline is for specialists with monitoring; the intramuscular route is first line.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Adrenaline reverses vasodilatation, bronchospasm and mucosal oedema and stabilises mast cells.",
      rule: "Hives plus airway, breathing or circulation problem: adrenaline.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old woman has had recurrent episodes since her teens of non-itchy swelling of a hand or her face lasting two to three days, and bouts of severe colicky abdominal pain. She has never had weals. Antihistamines have not helped. Her father has similar episodes.",
      lead: "Which test is most likely to be abnormal?",
      options: [
        { text: "Complement C4 and C1 inhibitor", why: "Correct. Hereditary angio-oedema: bradykinin-mediated swelling with low C4 and low or dysfunctional C1 inhibitor." },
        { text: "Total IgE", why: "The swelling is not IgE or mast cell-mediated.", errorType: "mechanism" },
        { text: "Skin-prick tests to common foods", why: "No weals, no relation to food and a family history point away from allergy.", errorType: "discrimination" },
        { text: "Thyroid autoantibodies", why: "Associated with chronic spontaneous urticaria, which has weals.", errorType: "discrimination" },
        { text: "Serum tryptase between attacks", why: "A marker of mast cell activation, normal in bradykinin-mediated angio-oedema.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Angio-oedema without weals, abdominal attacks, a family history and no response to antihistamines indicate C1 inhibitor deficiency.",
      rule: "Swelling without weals: check C4.",
    },
  },
  levels: {
    "Allergen, infection, drug, physical stimulus or autoantibody": { beginner: "Something sets the skin's guard cells off" },
    "Dermal mast cells degranulate": { beginner: "Mast cells in the skin release their chemicals" },
    "Histamine dilates vessels, makes them leak and stimulates itch nerves": { beginner: "Histamine makes tiny vessels leak and nerves itch" },
    "Weals: raised, pale-centred, migratory, gone within 24 hours": { beginner: "Raised itchy patches that fade within hours" },
    "Intense itch, often worse in the evening and with heat": { beginner: "Strong itch, worse when warm" },
    "Angio-oedema: deeper swelling of lips, eyelids, tongue": { beginner: "Swollen lips and eyelids" },
    "Usually no tests; limited bloods in chronic disease": { beginner: "Tests are rarely needed" },
    "Anaphylaxis or airway obstruction": { beginner: "A dangerous whole-body reaction or blocked airway" },
  },
  enquiry: {
    opening: "Hives are thought of as an allergy. Yet in most people who have them for months, no allergen is ever found.",
    questions: [
      {
        question: "If nothing from outside is setting off the mast cells in chronic spontaneous urticaria, what is?",
        status: "emerging",
        answer: {
          beginner: "In many people the body makes antibodies that stick to its own mast cells and switch them on. It is the immune system misfiring against itself, not a reaction to a food or washing powder. Why it starts, and why it often stops by itself after months or years, is not fully known.",
          student: "Two autoimmune mechanisms are described: IgG autoantibodies against the high-affinity IgE receptor or against IgE, which cross-link receptors directly; and IgE directed against self-antigens such as thyroid peroxidase ('autoallergy'). This fits the association with thyroid autoimmunity and the response to anti-IgE treatment. A proportion of patients show neither, and the cause there is unexplained.",
          advanced: "Functional tests (basophil activation, autologous serum skin test) and autoantibody assays agree imperfectly, so the proportions assigned to each endotype vary. Response to anti-IgE therapy is typically faster in the IgE-autoantibody pattern and slower in the IgG pattern, consistent with different mechanisms, but endotype-guided treatment is not yet standard. Coagulation pathway and eosinophil involvement are also reported.",
        },
        discriminate: "Whether autoantibody type measured before treatment predicts the speed and completeness of response to anti-IgE therapy.",
        limits: "Assays are not standardised or widely available, and autoantibodies are also found in some people without urticaria.",
        claims: ["SK-URT-010"],
      },
    ],
  },
  sources: [S.cksUrticaria, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-URT-010", text: "Mast cell activation by IgE-mediated, autoimmune and direct routes; histamine effects on venules and sensory nerves; definitions of weal and angio-oedema; acute (under six weeks) versus chronic (six weeks or more), spontaneous versus inducible; pharmacological aggravation by NSAIDs; bradykinin-mediated angio-oedema with ACE inhibitors and C1 inhibitor deficiency; urticarial vasculitis; anaphylaxis; autoimmune mechanisms in chronic spontaneous urticaria. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-URT-001", text: "Acute urticaria lasts under 6 weeks; chronic urticaria persists for 6 weeks or longer on a nearly daily basis (spontaneous, autoimmune or inducible). Investigations are not usually required. Acute urticaria is likely to be self-limiting. Offer a daily non-sedating antihistamine for up to 6 weeks, plus a short course (up to 7 days) of oral corticosteroid for severe symptoms; continue daily for 3 to 6 months if persistent or recurrent. If inadequate response: increase the antihistamine up to four times the licensed dose (off-label), switch antihistamine, add calamine or a sedating antihistamine at night, or refer to dermatology or immunology. Also refer suspected urticarial vasculitis (painful, persistent), food or latex allergy, or hard-to-manage inducible urticaria such as solar or cold; refer to a clinical psychologist when quality of life is badly affected.", source: "nice-cks-urticaria", locator: "CKS Urticaria: Summary", review: "unreviewed" },
    { id: "SK-URT-020", text: "Anaphylaxis management; stopping causative drugs and ACE inhibitors in angio-oedema; trigger avoidance; tests in chronic urticaria (full blood count, inflammatory marker, thyroid function and autoantibodies); targeted IgE or skin-prick testing; provocation tests; biopsy; C4 and C1 inhibitor testing; omalizumab and ciclosporin; allergy referral and adrenaline auto-injector; hereditary angio-oedema treatment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
