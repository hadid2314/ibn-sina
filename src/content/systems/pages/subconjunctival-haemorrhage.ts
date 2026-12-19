import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Subconjunctival haemorrhage. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const subconjunctivalHaemorrhage: TopicPage = {
  slug: "subconjunctival-haemorrhage",
  vignette: {
    text:
      "A 68-year-old man woke to find the white of his left eye bright red on the outer side. His wife noticed it before he did. He has had a chesty cough for a week. The eye does not hurt, there is no discharge, and he can read the newspaper as normal. The red patch is flat, has a sharp edge and you can see where it ends towards the back of the eye. He takes amlodipine for high blood pressure.",
    question: "Why is the eye so red when it feels normal, and what two checks are worth making?",
    reveal:
      "A subconjunctival haemorrhage: a small vessel under the clear skin of the eye has burst, probably during a bout of coughing, and the blood is trapped in a thin layer over the white of the eye. Nothing that matters for sight is involved, so there is no pain and vision is normal. It clears by itself over a week or two. Measure his blood pressure, and ask about anticoagulants, injury and previous episodes.",
  },
  summary: {
    beginner:
      "The white of the eye is covered by a thin, clear skin with tiny blood vessels. If one bursts, blood spreads under the clear skin and shows as a bright red patch. It looks alarming but does not hurt or affect sight, and it fades like a bruise in one to two weeks. It can follow coughing, straining or rubbing the eye, and is commoner with high blood pressure or blood-thinning medicines.",
    student:
      "Subconjunctival haemorrhage is bleeding between the conjunctiva and the sclera. It gives a flat, well-demarcated, bright red patch that hides the underlying sclera, with no pain, no discharge, no photophobia and normal visual acuity. Causes: spontaneous; Valsalva (coughing, vomiting, straining, heavy lifting); eye rubbing, minor trauma and contact lenses; hypertension; anticoagulant and antiplatelet medicines; and, rarely, bleeding disorders. It resolves in about one to two weeks without treatment. Check blood pressure, and the international normalised ratio (INR) if on warfarin. Red flags: significant trauma, a haemorrhage whose posterior edge cannot be seen after head or eye injury, pain, reduced vision, photophobia, recurrent or bilateral haemorrhages, and any haemorrhage in an infant.",
    advanced:
      "The diagnosis is made by what is absent: pain, visual loss, photophobia, discharge and pupil abnormality. After trauma the same appearance can conceal a penetrating injury or scleral rupture (a 360-degree, raised, dark haemorrhage with low pressure and a distorted pupil), and blood tracking forward from an orbital or skull base fracture has no visible posterior limit. In a baby beyond the first weeks after birth, an unexplained haemorrhage raises the possibility of non-accidental injury or severe coughing illness.",
  },
  normal: {
    beginner: "The conjunctiva is a clear, loose skin over the white of the eye, carrying fine blood vessels.",
    student:
      "The bulbar conjunctiva is a thin, transparent, vascular mucous membrane loosely attached to the sclera except near the limbus. Its small vessels are fragile and unsupported, and the space beneath it can hold blood.",
    advanced: "Conjunctival vessels become more fragile with age, hypertension, diabetes and arteriosclerosis, which explains the rise in spontaneous haemorrhages in older people.",
  },
  keyPoints: [
    "Bright red, flat, sharply edged patch with no pain and normal vision.",
    "Resolves in one to two weeks; no treatment is needed.",
    "Check blood pressure; check INR if on warfarin.",
    "After trauma, no visible posterior edge suggests an orbital or skull base fracture.",
    "Pain, reduced vision or photophobia mean it is something else.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Coughing, straining, rubbing, hypertension, anticoagulants",
      why: {
        beginner: "A sudden rise in pressure in the veins of the head, a knock or rub, or blood that clots less easily can make a tiny vessel give way. Often no cause is found.",
        student: "Valsalva manoeuvres raise venous pressure; minor trauma, eye rubbing and contact lenses shear vessels; hypertension, age and diabetes make them fragile; anticoagulants, antiplatelets and bleeding disorders impair haemostasis. Many are spontaneous.",
      },
      claims: ["EYE-SCH-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "A small conjunctival vessel ruptures",
      from: [{ id: "trigger", verb: "cause", type: "causes" }],
      why: {
        beginner: "The fine vessels on the eye have little support around them and break easily.",
        student: "Rupture of a conjunctival or episcleral vessel; the bleed is low pressure and small in volume.",
      },
      claims: ["EYE-SCH-010"],
    },
    {
      id: "pool",
      kind: "process",
      label: "Blood is trapped between conjunctiva and sclera",
      from: [{ id: "rupture", verb: "releases blood that spreads as", type: "causes" }],
      predict: "The blood sits in front of the white of the eye, away from the cornea and the inside of the eye. Would you expect pain or blurred vision?",
      why: {
        beginner: "The blood spreads out in a thin sheet under the clear skin and cannot escape, so it shows vividly against the white.",
        student: "Blood dissects in the loose subconjunctival space and stops at the limbus, where the conjunctiva is tethered. The cornea, anterior chamber and visual axis are not involved.",
      },
      claims: ["EYE-SCH-010"],
    },
    {
      id: "patch",
      kind: "sign",
      label: "Flat, bright red patch with sharp borders",
      from: [{ id: "pool", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "A solid red area, not a web of swollen vessels, with a clear edge you can see all the way round.",
        student: "Uniform red that obscures the sclera and individual vessels, well demarcated, with a visible posterior margin; the rest of the conjunctiva is white.",
      },
      claims: ["EYE-SCH-010"],
    },
    {
      id: "painless",
      kind: "symptom",
      label: "Painless, normal vision, no discharge",
      from: [{ id: "pool", verb: "spares the cornea and inside of the eye, so it is", type: "causes" }],
      why: {
        beginner: "Nothing sensitive or involved in seeing has been touched. At most the eye feels slightly full or gritty.",
        student: "No pain, photophobia or discharge; acuity and pupils are normal. Mild awareness or grittiness if the haemorrhage is raised.",
      },
      claims: ["EYE-SCH-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised blood pressure or INR in some",
      from: [{ id: "trigger", verb: "may be revealed by", type: "reveals" }],
      why: {
        beginner: "A blood pressure check, and a clotting check in people on warfarin, sometimes shows why it happened.",
        student: "Blood pressure may be high; INR may be above range on warfarin. Full blood count and clotting screen are for recurrent, bilateral or unexplained haemorrhages or bleeding elsewhere.",
      },
      claims: ["EYE-SCH-010", "EYE-SCH-020"],
    },
    {
      id: "resorb",
      kind: "compensation",
      label: "Blood is resorbed over one to two weeks",
      from: [{ id: "pool", verb: "is cleared as", type: "compensates" }],
      why: {
        beginner: "Like a bruise, it may spread a little and turn yellow-green before it fades.",
        student: "Haemoglobin is broken down and cleared; the patch may enlarge under gravity in the first day and changes colour before resolving without scarring. Larger bleeds and those on anticoagulants take longer.",
      },
      claims: ["EYE-SCH-010"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Serious cause missed: globe injury, fracture, bleeding disorder",
      from: [{ id: "patch", verb: "can hide or signal a", type: "risk" }],
      why: {
        beginner: "The haemorrhage is harmless, but occasionally it is the visible sign of a deeper injury or of a problem with clotting.",
        student: "After trauma: penetrating injury or globe rupture beneath the blood, or blood tracking from an orbital or base of skull fracture (no posterior limit). Recurrent or bilateral: hypertension, over-anticoagulation, thrombocytopenia or other bleeding disorder. In infants: consider non-accidental injury.",
      },
      claims: ["EYE-SCH-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Spontaneous", "Coughing, vomiting, straining", "Eye rubbing or minor trauma", "Contact lenses", "Hypertension", "Anticoagulants and antiplatelets", "Bleeding disorder", "Eye surgery or injection"] },
    { label: "Typical features", items: ["Flat bright red patch", "Sharp border", "Sclera hidden", "No pain", "Normal vision", "No discharge"] },
    { label: "Red flags", items: ["Significant trauma", "No visible posterior edge", "Pain or photophobia", "Reduced vision", "Abnormal pupil", "Recurrent or bilateral", "Infant"] },
    { label: "Other red eyes", items: ["Conjunctivitis", "Episcleritis", "Scleritis", "Keratitis", "Anterior uveitis", "Acute angle-closure glaucoma"] },
    { label: "Management", items: ["Reassure", "Lubricants if gritty", "Blood pressure", "INR if on warfarin", "Bloods if recurrent"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden red patch on the eye, often noticed by someone else or in the mirror", node: "patch", presents: ["red-eye"] },
      { text: "No pain; at most mild awareness or grittiness", node: "painless" },
      { text: "Vision unchanged", node: "painless" },
      { text: "Recent coughing, vomiting, straining or heavy lifting", node: "trigger", presents: ["cough"] },
      { text: "Taking an anticoagulant or antiplatelet medicine", node: "trigger", presents: ["patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy"] },
    ],
    signs: [
      { text: "Flat, uniform, bright red area with a sharp border, hiding the sclera", node: "patch", claims: ["EYE-SCH-010"] },
      { text: "Normal acuity, pupil and cornea; no discharge", node: "painless" },
      { text: "Raised blood pressure", node: "tests", presents: ["high-blood-pressure"] },
      { text: "After injury: posterior edge not visible, distorted pupil, reduced vision or a full-circle raised haemorrhage", node: "missed", presents: ["eye-trauma"] },
      { text: "Bruising or petechiae elsewhere", node: "missed", presents: ["bruising"] },
    ],
    labs: [
      { text: "INR above range in some people taking warfarin", node: "tests" },
      { text: "FBC and clotting normal in most; abnormal if a bleeding disorder is the cause", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination: acuity, pupils, cornea, the extent of the haemorrhage and its posterior edge",
        shows: {
          beginner: "The diagnosis is made by looking. Normal sight, no pain and a clear edge to the red patch are what make it safe.",
          student: "A clinical diagnosis. Reduced acuity, pain, photophobia, corneal staining, pupil abnormality or a history of significant trauma point to another diagnosis.",
        },
        node: "patch",
        claims: ["EYE-SCH-001", "EYE-SCH-020"],
      },
      { test: "Blood pressure", shows: "Undiagnosed or poorly controlled hypertension.", node: "tests", claims: ["EYE-SCH-020"] },
    ],
    confirmatory: [
      { test: "INR in people taking warfarin", shows: "Over-anticoagulation that needs dose adjustment.", node: "tests", claims: ["EYE-SCH-020"] },
    ],
    definitive: [
      { test: "FBC and clotting screen for recurrent, bilateral or unexplained haemorrhages, or bleeding elsewhere", shows: "Thrombocytopenia or a coagulation disorder.", node: "missed", claims: ["EYE-SCH-020"] },
      { test: "After significant trauma: specialist eye examination and CT of the orbits or head as indicated", shows: "Globe rupture, intraocular foreign body, or orbital or skull base fracture.", node: "missed", claims: ["EYE-SCH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Trauma with reduced vision, pain, an abnormal pupil or a haemorrhage with no visible posterior edge: same-day referral to eye casualty or the emergency department; protect the eye with a shield and do not press on it", claims: ["EYE-SCH-020"] },
    ],
    firstLine: [
      { action: "Reassure: it is harmless, needs no treatment and clears in one to two weeks, changing colour as it does", claims: ["EYE-SCH-020"] },
      { action: "Lubricating eye drops if the eye feels gritty; advise against rubbing", claims: ["EYE-SCH-020"] },
    ],
    definitive: [
      { action: "Treat what is found: manage raised blood pressure, adjust warfarin if the INR is high; do not stop an anticoagulant or antiplatelet for an uncomplicated haemorrhage", claims: ["EYE-SCH-020"] },
    ],
    escalation: [
      { action: "Recurrent or bilateral haemorrhages, or other bleeding or bruising: FBC and clotting screen, and refer according to the result", claims: ["EYE-SCH-020"] },
      { action: "An unexplained haemorrhage in an infant: paediatric assessment the same day, with safeguarding in mind", claims: ["EYE-SCH-020"] },
    ],
  },
  reasoning: [
    { answer: "The conjunctiva is a clear, loosely attached membrane over the sclera with small fragile vessels." },
    { answer: "A vessel ruptures after a rise in venous pressure, minor trauma, or because vessels are fragile or clotting is impaired." },
    { answer: "Blood is trapped under the conjunctiva in front of the sclera, away from the cornea and the inside of the eye, and is resorbed over one to two weeks." },
    { answer: "A sudden, flat, bright red, sharply demarcated patch with no pain, no discharge and normal vision." },
    { answer: "Conjunctivitis, episcleritis, scleritis, keratitis, anterior uveitis, acute angle-closure glaucoma, and globe injury after trauma." },
    { answer: "Trauma, no visible posterior edge, pain, photophobia, reduced vision, an abnormal pupil, recurrence, or an infant." },
    { answer: "Confirm that the eye is otherwise normal, reassure, and look for a treatable cause with blood pressure and, on warfarin, an INR." },
    { answer: "Trauma or any abnormality of vision or the pupil sends the patient to eye casualty; recurrence prompts blood tests." },
  ],
  twist: {
    change: "The same red patch appears in a 30-year-old man an hour after a metal fragment flew up while he was hammering without eye protection. Vision in that eye is blurred and the pupil is drawn into a teardrop shape.",
    consequence: "This is a penetrating eye injury until proven otherwise, with the haemorrhage covering the entry site. He needs a shield over the eye, nothing pressed on it, and immediate referral to ophthalmology with imaging for a foreign body.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a subconjunctival haemorrhage looks dramatic but causes no pain and no loss of vision.",
      prompt: "Where is the blood, and what is not involved?",
      keyPoints: ["Blood lies between conjunctiva and sclera", "Seen vividly against white sclera through clear conjunctiva", "Stops at the limbus", "Cornea, anterior chamber and visual axis spared"],
      model: "A small conjunctival vessel bleeds into the loose space between the transparent conjunctiva and the white sclera, so even a little blood is strikingly visible. The blood stops at the limbus where the conjunctiva is tethered, and does not reach the cornea, the anterior chamber or the visual axis, so there is no pain, photophobia or change in acuity.",
      rule: "Red but quiet: the blood is outside the eye.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman on apixaban has a painless, sharply bordered red patch on the nasal side of one eye after a week of constipation. Acuity is normal.",
      prompt: "What is the diagnosis and what should you do about her anticoagulant?",
      keyPoints: ["Painless, demarcated red patch with normal vision", "Straining as the trigger", "Reassure and check blood pressure", "Continue the anticoagulant"],
      model: "A subconjunctival haemorrhage. Reassure her that it will clear in one to two weeks, check her blood pressure and treat the constipation. The anticoagulant continues: this is a minor bleed and stopping it would expose her to thrombosis.",
      answerLabel: "Subconjunctival haemorrhage",
      rule: "Minor bleed: keep the anticoagulant.",
    },
    q3: {
      kind: "investigation",
      stem: "A 64-year-old man with no medical history and no regular medicines has a first spontaneous subconjunctival haemorrhage. The eye examination is otherwise normal.",
      lead: "Which single check is most appropriate?",
      options: [
        { text: "Blood pressure measurement", why: "Correct. Hypertension is a common, treatable association and simple to detect." },
        { text: "CT of the head", why: "No trauma or neurological features to justify it.", errorType: "application" },
        { text: "Full clotting screen and haematology referral", why: "Reserved for recurrent, bilateral or unexplained bleeding.", errorType: "sequencing" },
        { text: "Conjunctival swab", why: "There is no discharge; this is not infection.", errorType: "mechanism" },
        { text: "Intraocular pressure measurement", why: "Tests for glaucoma, which gives pain and reduced vision.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A first, typical haemorrhage needs reassurance and a blood pressure check, with further tests only if it recurs.",
      rule: "First episode: check the blood pressure.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 25-year-old is punched in the face. There is a subconjunctival haemorrhage on the outer side of the eye that extends backwards so that its posterior edge cannot be seen, with bruising around the eye.",
      lead: "What does the absent posterior edge suggest?",
      options: [
        { text: "Blood tracking forward from an orbital or skull base fracture", why: "Correct. Blood arising behind the eye has no posterior limit in front." },
        { text: "A simple haemorrhage that needs reassurance only", why: "A simple haemorrhage has a visible posterior margin.", errorType: "discrimination" },
        { text: "Bacterial conjunctivitis", why: "Gives diffuse injection with discharge, not a sheet of blood.", errorType: "knowledge" },
        { text: "Episcleritis", why: "A sectoral inflammatory redness with visible vessels, unrelated to trauma.", errorType: "discrimination" },
        { text: "Acute angle-closure glaucoma", why: "Gives a painful red eye with a fixed mid-dilated pupil.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "After head or facial injury, a haemorrhage without a posterior border should prompt assessment and imaging for fracture.",
      rule: "No back edge after trauma: think fracture.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old woman with rheumatoid arthritis has a diffusely red eye with a deep, boring pain that wakes her at night and is worse on eye movement. The globe is tender.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Scleritis", why: "Correct. Severe deep pain, tenderness and an autoimmune association; needs urgent ophthalmology." },
        { text: "Subconjunctival haemorrhage", why: "Painless, with a flat patch of blood and no tenderness.", errorType: "discrimination" },
        { text: "Episcleritis", why: "Mild discomfort only, without boring pain or globe tenderness.", errorType: "discrimination" },
        { text: "Allergic conjunctivitis", why: "Itchy and bilateral, not deeply painful.", errorType: "knowledge" },
        { text: "Dry eye", why: "Gritty irritation, not pain that wakes from sleep.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Pain is the feature that excludes a subconjunctival haemorrhage and demands another diagnosis.",
      rule: "A painful red eye is never just a haemorrhage.",
    },
  },
  levels: {
    "Coughing, straining, rubbing, hypertension, anticoagulants": { beginner: "A cough, strain, rub, high pressure or blood thinners" },
    "A small conjunctival vessel ruptures": { beginner: "A tiny surface vessel bursts" },
    "Blood is trapped between conjunctiva and sclera": { beginner: "Blood spreads under the clear skin of the eye" },
    "Flat, bright red patch with sharp borders": { beginner: "A bright red patch with a clear edge" },
    "Painless, normal vision, no discharge": { beginner: "No pain and sight is normal" },
    "Raised blood pressure or INR in some": { beginner: "Sometimes high blood pressure or thin blood" },
    "Blood is resorbed over one to two weeks": { beginner: "It fades like a bruise in a week or two" },
    "Serious cause missed: globe injury, fracture, bleeding disorder": { beginner: "Rarely a sign of a deeper injury or clotting problem" },
  },
  enquiry: {
    opening: "People are often told that a burst vessel on the eye means their blood pressure is high, yet most people who have one have no cause found.",
    questions: [
      {
        question: "How strong is the link between a spontaneous subconjunctival haemorrhage and high blood pressure?",
        status: "debated",
        answer: {
          beginner: "High blood pressure is found more often in people with these haemorrhages, especially older people, so it is worth a check. But both are common, and for many people the haemorrhage is simply bad luck.",
          student: "Hypertension is the systemic condition most often reported alongside spontaneous haemorrhage in older adults, while in younger people trauma and contact lenses dominate. An association in case series does not show that a single haemorrhage predicts cardiovascular risk, and many cases are idiopathic.",
          advanced: "Case series lack matched controls, and both hypertension and haemorrhage rise with age, so confounding is hard to remove. Whether recurrent haemorrhage identifies people with poorer vascular health independently of measured blood pressure is not established.",
        },
        discriminate: "Comparing blood pressure in people with a haemorrhage against age-matched people without one, measured in the same way, would show whether the association is more than age.",
        limits: "Most people with a haemorrhage never seek care, so studied groups are not representative.",
        claims: ["EYE-SCH-010"],
      },
    ],
  },
  sources: [S.cksRedEye, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-SCH-010", text: "Anatomy of the bulbar conjunctiva and its vessels; causes of subconjunctival haemorrhage including Valsalva, minor trauma, contact lenses, hypertension, antithrombotic medicines and bleeding disorders; clinical appearance and absence of pain or visual loss; natural history of resorption over about one to two weeks; significance of an absent posterior border after trauma; features of globe rupture; significance in infants; differential diagnosis of the red eye; reported association with hypertension. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-SCH-001", text: "NICE CKS Red eye (revised March 2026): serious or sight-threatening causes include acute glaucoma, anterior uveitis, corneal ulcer, contact lens-related keratitis or corneal foreign body, ophthalmia neonatorum, trauma (penetrating injury or high-velocity foreign body), chemical injury, scleritis and endophthalmitis. Assessment covers onset, pain, visual change, discharge, photophobia, contact lens use, trauma or chemical exposure, then inspection, visual acuity, fluorescein staining and pupil size and reactions. Red flags: reduced acuity, moderate to severe pain, headache, photophobia, ciliary injection, corneal staining, abnormal pupils, pain on pupil constriction, loss of red reflex, hyphaema or hypopyon. Referral need and urgency depend on the suspected cause and red flags.", source: "nice-cks-red-eye", locator: "CKS Red eye: Summary", review: "unreviewed" },
    { id: "EYE-SCH-020", text: "Clinical diagnosis with acuity and pupil examination; blood pressure measurement; INR for people on warfarin; full blood count and clotting screen for recurrent, bilateral or unexplained haemorrhage; reassurance and lubricants; continuing anticoagulant and antiplatelet medicines for an uncomplicated haemorrhage; same-day referral and imaging after significant trauma or with pain, reduced vision or pupil abnormality; paediatric assessment for an unexplained haemorrhage in an infant. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
