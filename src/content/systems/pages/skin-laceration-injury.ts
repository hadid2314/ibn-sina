import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Skin laceration or injury: how skin and the structures beneath it are breached by sharp, blunt, bite and shearing
 * injuries, how to find hidden damage (tendon, nerve, vessel, foreign body) and how to clean, close and protect the
 * wound. Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const skinLacerationInjury: TopicPage = {
  slug: "skin-laceration-injury",
  vignette: {
    text:
      "A 34-year-old chef slipped while carrying a tray of glasses and cut the palm of his right hand at the base of his index finger. The wound is 2 cm long and bleeding steadily but stops with firm pressure. He says the tip of his index finger feels 'woolly' on the thumb side. When his other fingers are held straight, he cannot bend the tip of the index finger.",
    question: "What has been injured beneath the skin, and what should happen next?",
    reveal:
      "The glass has gone deeper than the skin. Loss of sensation on one side of the fingertip means a digital nerve has been cut, and inability to bend the fingertip on its own means the deep flexor tendon is divided. Small wounds on the hand often hide serious damage. He needs analgesia, a documented neurovascular and tendon examination, a radiograph to look for retained glass, wound cleaning, tetanus status checked, and same-day referral to the hand surgery team for exploration and repair rather than closure in the emergency department.",
  },
  summary: {
    beginner:
      "A cut or tear in the skin lets blood out and germs in. The danger is often not the cut you can see but what lies under it: tendons, nerves, blood vessels and pieces of glass or dirt. Every wound needs checking for these, careful cleaning, closing in the right way and protection against tetanus.",
    student:
      "Wounds are incised (clean sharp edges), lacerations (blunt force splitting skin, with ragged, bruised edges), abrasions, puncture wounds, bites and skin tears (shearing of fragile skin, typically on the shins and forearms of older people). Assess ABCDE and control bleeding with direct pressure. Take a history of mechanism, time, contamination, tetanus immunisation and hand dominance. Examine distal to the wound for perfusion, sensation and each tendon's function, then explore under good light and anaesthesia. Radiograph for glass or metal; ultrasound can show wood and plastic. Irrigate, debride, then close with sutures, adhesive strips or tissue glue, or leave open (delayed primary closure) if heavily contaminated or a bite. Assess tetanus risk; give antibiotics for bites and high-risk wounds. Refer tendon, nerve, vascular, joint and complex facial wounds. Consider self-harm and safeguarding.",
    advanced:
      "Wound healing runs through haemostasis, inflammation, proliferation and remodelling; anything that prolongs inflammation (foreign material, dead tissue, bacteria, poor perfusion, smoking, diabetes, steroids) delays it and raises infection risk. Partial tendon division can preserve movement but rupture later, so function testing alone does not exclude injury and exploration matters. Animal and human bites inoculate mixed oral flora into deep spaces; a 'fight bite' over a knuckle may have entered the joint with the fist clenched, and the tendon wound moves away from the skin wound when the hand is opened.",
  },
  normal: {
    beginner: "Skin is a tough, stretchy wrapping. When it is cut, blood clots to seal it, and over days to weeks new tissue fills the gap and the scar slowly strengthens.",
    student:
      "The epidermis is the barrier; the dermis gives strength through collagen and carries vessels and nerves. Healing passes from haemostasis (platelet plug, fibrin) to inflammation (neutrophils, then macrophages), proliferation (granulation tissue, re-epithelialisation, contraction) and remodelling (collagen cross-linking over months). Closed clean wounds heal by primary intention; open wounds heal by secondary intention.",
    advanced: "A scar never regains the full tensile strength of unwounded skin. Skin tension lines determine how wide a scar becomes, which is why wound orientation matters for cosmetic outcome.",
  },
  keyPoints: [
    "Control bleeding with direct pressure and elevation before anything else.",
    "Examine distal function before local anaesthetic: perfusion, sensation and each tendon.",
    "Small hand wounds hide tendon and nerve injuries; explore under good light.",
    "Radiograph for glass or metal; consider ultrasound for wood or plastic.",
    "Bites and contaminated wounds: irrigate, usually leave open, give antibiotics.",
    "Always check tetanus status; consider self-harm, assault and safeguarding.",
  ],
  mechanism: [
    {
      id: "barrier",
      kind: "trigger",
      label: "Skin barrier breached and healing cascade starts",
      why: {
        beginner: "A cut breaks the skin's wrapping; blood clots to seal it and the body begins repair.",
        student: "Breach of epidermis and dermis exposes collagen and tissue factor, starting platelet plug formation and coagulation, then inflammation, proliferation and remodelling.",
      },
      claims: ["SKP-SLI-010"],
    },
    {
      id: "sharp",
      kind: "process",
      label: "Sharp object slices cleanly and can reach deep structures (incised wound)",
      from: [{ id: "barrier", verb: "is breached when", type: "causes" }],
      predict: "Why does a small, clean cut over the palm worry clinicians more than a long graze on the thigh?",
      why: {
        beginner: "Glass and knives cut cleanly and can go deep through a small opening.",
        student: "Incised wounds have clean edges and little tissue loss, so they close well, but depth is hidden by a small skin opening. In the hand and wrist, tendons, digital nerves and arteries lie just beneath the skin.",
      },
      claims: ["SKP-SLI-010"],
    },
    {
      id: "blunt",
      kind: "process",
      label: "Blunt force crushes and splits skin over bone (laceration)",
      from: [{ id: "barrier", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "A blow splits the skin where it is stretched over bone, leaving ragged, bruised edges.",
        student: "Crush and tension split the skin, typically over the scalp, eyebrow or shin, with bruised edges, tissue bridges and devitalised tissue that raises infection risk. Look for an underlying fracture.",
      },
      claims: ["SKP-SLI-010"],
    },
    {
      id: "bite",
      kind: "process",
      label: "Teeth or dirt inoculate bacteria deep into tissue (bites, contaminated wounds)",
      from: [{ id: "barrier", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "Bites and dirty wounds push germs deep under the skin, where they can multiply.",
        student: "Animal and human bites carry mixed oral flora into puncture tracks and tendon sheaths; soil-contaminated wounds carry tetanus risk. Puncture wounds look small but are hard to clean.",
      },
      claims: ["SKP-SLI-010"],
    },
    {
      id: "shear",
      kind: "process",
      label: "Shearing peels thin, fragile skin (skin tear)",
      from: [{ id: "barrier", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "In older people, a minor knock can peel back thin skin like a flap.",
        student: "Ageing, long-term steroid use and sun damage thin the dermis, so minor friction or shear lifts a flap, typically on the shin or forearm. Flaps have poor blood supply and heal slowly; sutures tear through.",
      },
      claims: ["SKP-SLI-010"],
    },
    {
      id: "deficit",
      kind: "sign",
      label: "Loss of sensation, movement or perfusion beyond the wound",
      from: [{ id: "sharp", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "If a finger cannot bend or feels numb, something under the skin has been cut.",
        student: "Test two-point or light-touch sensation on each side of a digit, each flexor tendon separately (deep flexor: bend the fingertip with the middle joint held; superficial flexor: hold the other fingers straight), extensors, capillary refill and pulses. Pain on movement against resistance suggests partial tendon division.",
      },
      claims: ["SKP-SLI-010", "SKP-SLI-020"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Radiograph or ultrasound shows a retained foreign body or fracture",
      from: [{ id: "sharp", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An X-ray can find hidden glass or metal, and broken bone under the cut.",
        student: "Most glass and metal is radio-opaque; wood and plastic often are not, and ultrasound helps. A retained foreign body causes persistent pain, infection and failure to heal.",
      },
      claims: ["SKP-SLI-020"],
    },
    {
      id: "infect",
      kind: "complication",
      label: "Wound infection, tendon sheath infection or tetanus",
      from: [
        { id: "bite", verb: "can lead to", type: "risk" },
        { id: "blunt", verb: "with dead tissue can lead to", type: "risk" },
      ],
      why: {
        beginner: "Germs left in the wound can cause spreading redness, pus or, rarely, tetanus.",
        student: "Cellulitis, abscess and flexor tendon sheath infection (fusiform finger swelling, held flexed, pain on passive extension, tenderness along the sheath) need urgent treatment. Tetanus causes muscle spasm and can follow even trivial contaminated wounds in unimmunised people.",
      },
      claims: ["SKP-SLI-010"],
    },
    {
      id: "scar",
      kind: "complication",
      label: "Poor healing, wound breakdown or disfiguring scar",
      from: [{ id: "shear", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "Some wounds heal slowly, break open or leave a wide or raised scar.",
        student: "Poor perfusion, tension, haematoma, infection, diabetes, smoking and steroids impair healing; hypertrophic and keloid scars follow excess collagen deposition. Pretibial flaps may become chronic leg ulcers.",
      },
      claims: ["SKP-SLI-010"],
    },
  ],
  mindMap: [
    { label: "Mechanism", items: ["Incised (sharp)", "Laceration (blunt)", "Puncture", "Abrasion", "Skin tear (shear)", "Degloving"] },
    { label: "High-risk wounds", items: ["Animal or human bite", "Soil or faecal contamination", "Over a joint (possible joint entry)", "Hand and wrist", "Face, lip and eyelid margin"] },
    { label: "Hidden injuries", items: ["Tendon", "Nerve", "Artery", "Retained foreign body", "Fracture", "Joint penetration"] },
    { label: "Red flags", items: ["Uncontrolled bleeding", "Distal numbness or weakness", "Pale or cool digit", "Bite over a knuckle", "Wound inconsistent with the story", "Self-harm"] },
    { label: "Key steps", items: ["Pressure and elevation", "Neurovascular and tendon examination", "Radiograph or ultrasound", "Irrigation and debridement", "Closure method", "Tetanus status", "Antibiotics for bites"] },
  ],
  presentation: {
    symptoms: [
      { text: "Mechanism: glass, knife, blunt blow, bite, fall or friction; time since injury", node: "barrier", presents: ["minor-trauma", "bites-and-stings"] },
      { text: "Numbness, tingling or weakness beyond the wound", node: "deficit", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Feeling of something still in the wound, or pain on movement", node: "xray" },
      { text: "Tetanus immunisation history, diabetes, steroids, anticoagulants, smoking", node: "scar", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
      { text: "How it happened, if the story does not fit or the wound may be self-inflicted", node: "barrier", presents: ["self-harm-presentation"] },
    ],
    signs: [
      { text: "Depth, length, edges, contamination, tissue loss and flap viability", node: "blunt" },
      { text: "Pulsatile or uncontrolled bleeding", node: "sharp", presents: ["massive-haemorrhage"] },
      { text: "Altered posture of a finger at rest, loss of tendon function, sensory loss, poor capillary refill", node: "deficit" },
      { text: "Spreading redness, swelling, pus or a swollen finger held bent", node: "infect", presents: ["fever"] },
    ],
    labs: [
      { text: "Radiograph: radio-opaque foreign body, fracture, air in a joint", node: "xray", claims: ["SKP-SLI-020"] },
      { text: "Ultrasound: non-radio-opaque foreign body or tendon discontinuity", node: "xray", claims: ["SKP-SLI-020"] },
      { text: "Blood glucose if diabetes is suspected in a slow-healing or infected wound", node: "scar" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, then a documented neurovascular and tendon examination before local anaesthetic",
        shows: {
          beginner: "Checks the person is stable and finds damaged nerves, tendons or vessels before numbing the area.",
          student: "Record perfusion, sensation and each tendon's function distal to the wound; then explore the wound under anaesthesia, good light and a bloodless field to see its base.",
        },
        node: "deficit",
        claims: ["SKP-SLI-001", "SKP-SLI-020"],
      },
      { test: "Plain radiograph when glass, metal or fracture is possible", shows: "Radio-opaque foreign body, fracture or air in a joint.", node: "xray", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound for suspected wood, plastic or tendon injury", shows: "Non-radio-opaque foreign bodies and some tendon injuries.", node: "xray", claims: ["SKP-SLI-020"] },
      { test: "Wound swab if the wound is clinically infected", shows: "Organism and sensitivities to guide antibiotics; not useful in a clean fresh wound.", node: "infect", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
    ],
    definitive: [
      { test: "Surgical exploration in theatre", shows: "The full extent of tendon, nerve, vessel and joint injury, with repair at the same time.", node: "deficit", claims: ["SKP-SLI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Direct pressure and elevation for bleeding; analgesia; remove rings from an injured hand; consider whether this is self-harm, assault or a safeguarding concern", claims: ["SKP-SLI-020"] },
      { action: "Local anaesthesia, then thorough irrigation with clean water or saline and removal of debris and dead tissue", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
    ],
    firstLine: [
      { action: "Close clean wounds: sutures for most, adhesive strips or tissue glue for small low-tension wounds, adhesive strips (not sutures) for pretibial skin tears after repositioning the flap", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
      { action: "Bites and heavily contaminated wounds: irrigate, usually leave open or close later, and give antibiotics; assess the need for blood-borne virus and rabies risk assessment where relevant", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
      { action: "Assess tetanus risk from the wound and immunisation history; give vaccine and, for high-risk wounds in incompletely immunised people, immunoglobulin", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
    ],
    definitive: [
      { action: "Tendon, nerve or arterial injury, joint penetration, or complex facial wounds (eyelid margin, lip vermilion border): specialist repair", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
      { action: "Aftercare: wound care advice, timing of suture removal by site, and safety-netting for infection", claims: ["SKP-SLI-001", "SKP-SLI-020"] },
    ],
    escalation: [
      { action: "Uncontrolled bleeding or an ischaemic limb: vascular or plastic surgery urgently. Hand tendon or nerve injury: hand surgery the same day. Self-harm: mental health assessment", claims: ["SKP-SLI-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin is a barrier; when breached, haemostasis seals the gap and healing proceeds through inflammation, proliferation and remodelling." },
    { answer: "Sharp, blunt, bite and shearing forces breach the skin and may reach tendons, nerves, vessels, bone or joints, or leave foreign material and bacteria." },
    { answer: "Bleeding, loss of function from hidden injury, infection including tetanus, poor healing and scarring." },
    { answer: "A wound with a story: mechanism, time, contamination; then distal sensation, movement and perfusion, and the wound itself." },
    { answer: "Simple wound; wound with tendon or nerve injury; retained foreign body; bite; joint penetration; underlying fracture; non-accidental or self-inflicted injury." },
    { answer: "Uncontrolled or pulsatile bleeding, distal ischaemia, neurological or tendon deficit, bite over a knuckle, signs of spreading infection, and a story that does not fit." },
    { answer: "Stop bleeding, examine before anaesthetic, image for foreign bodies, clean thoroughly, choose closure by contamination and site, protect against tetanus, refer deep injuries." },
    { answer: "A deficit, foreign body or bite changes closure and referral; immunisation status changes tetanus prophylaxis; frailty and steroids change the closure method." },
  ],
  twist: {
    change: "The same man's wound is instead over the knuckle of his middle finger, and he admits it happened when he punched someone in the mouth the night before.",
    consequence: "This is a human bite injury ('fight bite') that may have entered the joint or tendon sheath. Radiograph for tooth fragments, do not close it, give antibiotics, and refer to hand surgery for exploration and washout.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a heavily contaminated wound or bite is usually not closed straight away.",
      prompt: "What happens to bacteria sealed inside a closed wound?",
      keyPoints: ["Bites inoculate mixed bacteria deep into tissue", "Dead tissue and debris prolong inflammation", "Closing traps bacteria in a warm, poorly drained space", "Infection then spreads into deeper tissues", "Leaving open allows drainage; closure can follow later"],
      model: "Bites and contaminated wounds carry bacteria and debris deep into tissue. Closing the skin traps them in a poorly drained space with dead tissue, where they multiply and spread. Irrigation, debridement and leaving the wound open (with delayed closure when clean) lets it drain and lowers infection risk.",
      rule: "Dirty in, leave open.",
    },
    q2: {
      kind: "recognition",
      stem: "A 26-year-old woman cut the front of her wrist on a broken window. Bright red blood spurts from the wound, and her hand beyond it is pale and cool.",
      prompt: "What is the most dangerous injury and what is the first step?",
      keyPoints: ["Pulsatile bright red bleeding", "Distal pallor and coolness", "Arterial injury (radial or ulnar)", "Firm direct pressure and elevation", "Urgent surgical repair"],
      model: "An arterial injury at the wrist. Apply firm direct pressure and elevate, assess ABCDE and for blood loss, and refer urgently for surgical exploration; check median and ulnar nerve and flexor tendons, which run alongside.",
      answerLabel: "Arterial injury",
      rule: "Spurting and pale beyond: artery.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 84-year-old woman on long-term prednisolone knocked her shin on a car door. A thin flap of skin has peeled back from a 5 cm wound.",
      lead: "Which is the best description and approach?",
      options: [
        { text: "Pretibial skin tear: reposition the flap and secure with adhesive strips", why: "Correct. Fragile skin tears; sutures cut through thin skin and impair flap blood supply." },
        { text: "Simple incised wound: close with sutures", why: "Sutures tear through fragile, steroid-thinned skin.", errorType: "application" },
        { text: "Arterial ulcer: refer to vascular surgery", why: "This is acute trauma, not a chronic ulcer.", errorType: "discrimination" },
        { text: "Degloving injury needing theatre", why: "A small flap from minor trauma is a skin tear, not degloving.", errorType: "discrimination" },
        { text: "Leave open because all leg wounds become infected", why: "Overgeneralisation; the flap is best repositioned.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Steroids and age thin the dermis, so shear lifts a flap. Repositioning it with adhesive strips preserves its blood supply.",
      rule: "Thin skin: strips, not stitches.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old man trod on a broken bottle. There is a 1 cm wound in the sole of his foot that still hurts to walk on two days later.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Plain radiograph of the foot", why: "Correct. Most glass is radio-opaque; a retained fragment explains persistent pain." },
        { text: "MRI of the foot", why: "Not a first-line test for a radio-opaque foreign body.", errorType: "sequencing" },
        { text: "Wound swab", why: "No signs of infection are described; it does not find glass.", errorType: "application" },
        { text: "Full blood count and C-reactive protein", why: "Do not locate a foreign body.", errorType: "application" },
        { text: "No investigation; reassure", why: "Persistent pain after glass injury suggests a retained fragment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Glass is usually visible on plain radiographs, which should be taken whenever glass may be retained.",
      rule: "Glass in, X-ray it.",
    },
    q5: {
      kind: "management",
      stem: "A 22-year-old has a 3 cm clean laceration on his forearm from a garden tool contaminated with soil. He is unsure whether he has had tetanus vaccines. Sensation, movement and perfusion are normal.",
      lead: "Besides cleaning and closing the wound, what else is most important?",
      options: [
        { text: "Assess tetanus risk and give vaccine, with immunoglobulin if the wound is high risk", why: "Correct. Soil contamination with uncertain immunisation needs tetanus prophylaxis." },
        { text: "Routine oral antibiotics for two weeks", why: "Not routinely needed for a cleaned, clean-edged wound.", errorType: "knowledge" },
        { text: "Refer to plastic surgery", why: "No deep structure injury is present.", errorType: "threshold" },
        { text: "MRI of the forearm", why: "Not indicated.", errorType: "application" },
        { text: "Nothing further", why: "Misses tetanus prophylaxis in a soil-contaminated wound.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Soil-contaminated wounds are tetanus-prone; uncertain immunisation needs vaccination and, for high-risk wounds, immunoglobulin.",
      rule: "Soil and unsure: think tetanus.",
      safetyCritical: true,
    },
  },
  levels: {
    "Skin barrier breached and healing cascade starts": { beginner: "The skin is cut and starts to heal" },
    "Sharp object slices cleanly and can reach deep structures (incised wound)": { beginner: "A sharp cut can go deep" },
    "Blunt force crushes and splits skin over bone (laceration)": { beginner: "A blow splits the skin" },
    "Teeth or dirt inoculate bacteria deep into tissue (bites, contaminated wounds)": { beginner: "Bites push germs in deep" },
    "Shearing peels thin, fragile skin (skin tear)": { beginner: "Thin skin peels back" },
    "Loss of sensation, movement or perfusion beyond the wound": { beginner: "Numb, weak or pale beyond the cut" },
    "Radiograph or ultrasound shows a retained foreign body or fracture": { beginner: "A scan finds glass or broken bone" },
    "Wound infection, tendon sheath infection or tetanus": { beginner: "The wound gets infected" },
    "Poor healing, wound breakdown or disfiguring scar": { beginner: "Slow healing or a bad scar" },
  },
  enquiry: {
    opening: "Two identical cuts can heal very differently: one leaves a fine line, the other a thick, raised scar that spreads beyond the wound.",
    questions: [
      {
        question: "Why do some people form keloid scars after minor injuries?",
        status: "debated",
        answer: {
          beginner: "Some people's skin keeps making scar material long after the wound has closed, so the scar grows. It runs in families and is more common in darker skin.",
          student: "Keloids extend beyond the original wound and arise from prolonged fibroblast activity and collagen deposition. Genetic predisposition, skin tension and sites such as the earlobe, chest and shoulders contribute.",
          advanced: "Growth factor signalling, mechanical tension and local inflammation all appear involved, but why the normal switch from proliferation to remodelling fails in some people and not others is not settled, and treatments have high recurrence rates.",
        },
        discriminate: "Does reducing tension across a healing wound prevent keloid formation in predisposed people, independent of other measures?",
        limits: "Studies are small, outcome measures vary, and keloid behaviour differs between body sites.",
        claims: ["SKP-SLI-010"],
      },
    ],
  },
  sources: [S.cksLacerations, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-SLI-010", text: "Phases of wound healing; types of wound (incised, laceration, puncture, bite, skin tear) and their mechanisms; anatomy of hidden injury in the hand and wrist; factors impairing healing; wound infection, flexor tendon sheath infection and tetanus; keloid and hypertrophic scarring. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-SLI-001", text: "NICE CKS Lacerations (revised December 2022): infection is the commonest complication; risk is high with soil, faecal, body fluid or pus contamination, diabetes, older age, jagged margins or length over 5 cm. Assess the time and cause, history, allergies and tetanus vaccine history, the wound, deeper structures and infection. Clean, close and dress low-risk wounds; clean and dress infected or high-risk wounds and close after 2 to 5 days if not infected. Consider antibiotics (swab first if infected) and tetanus prophylaxis for susceptible wounds. Admit for severe infection or tetanus. Refer to A&E for possible vascular, nerve, tendon or bone damage, facial wounds crossing lip, nose or ear margins, infected palm wounds, cellulitis over a joint, significant contamination, possible retained foreign body (including all glass injuries), complex or gaping wounds, tissue loss, unsuitability for local anaesthetic, or high-risk tetanus-prone wounds.", source: "nice-cks-lacerations", locator: "CKS Lacerations: Summary", review: "unreviewed" },
    { id: "SKP-SLI-020", text: "ABCDE and haemorrhage control; neurovascular and tendon examination before anaesthetic; radiograph for glass or metal and ultrasound for non-radio-opaque foreign bodies; irrigation and debridement; closure by sutures, adhesive strips or glue, adhesive strips for skin tears; leaving bites and contaminated wounds open with antibiotics; tetanus risk assessment, vaccine and immunoglobulin; specialist referral for tendon, nerve, vascular, joint and complex facial injuries; safeguarding and self-harm assessment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
