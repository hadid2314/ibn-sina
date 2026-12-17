import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ehlers-Danlos syndromes. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const ehlersDanlosSyndrome: TopicPage = {
  slug: "ehlers-danlos-syndrome",
  vignette: {
    text:
      "A 19-year-old dance student attends after her shoulder came out of joint for the fourth time, on this occasion while reaching for a shelf. She has always been 'double-jointed', bruises with minor knocks and has wide, papery scars on both knees from childhood falls. Her skin feels soft and can be drawn well away from her forearm. Her mother has similar joints. Her platelet count and clotting screen are normal.",
    question: "What links loose joints, stretchy skin, fragile scars and easy bruising with normal clotting tests?",
    reveal:
      "A heritable disorder of connective tissue in which collagen, the protein that gives skin, ligaments and vessel walls their strength, is faulty. Ligaments are lax, skin stretches and heals poorly, and small vessels tear easily even though the blood clots normally. The priorities are to recognise the type, because the rare vascular type carries a risk of arterial and organ rupture, and to protect joints through physiotherapy rather than repeated surgery.",
  },
  summary: {
    beginner:
      "Ehlers-Danlos syndromes are a group of inherited conditions in which the body's 'scaffolding' protein, collagen, is weaker than normal. Joints bend too far and slip out of place, skin is soft, stretchy and slow to heal, and bruises come easily. Most people are helped by physiotherapy, pacing and pain management. One rare type affects blood vessel walls and needs specialist care.",
    student:
      "The Ehlers-Danlos syndromes (EDS) are heritable connective tissue disorders caused by defects in collagen or the proteins that process it; most are autosomal dominant. Hypermobile EDS is the commonest, has no identified gene and is a clinical diagnosis using the Beighton score with systemic features and family history. Classical EDS (type V collagen) gives hyperextensible skin and atrophic scars. Vascular EDS (type III collagen, COL3A1) gives thin translucent skin, easy bruising and risk of arterial, bowel and uterine rupture. Common features: joint hypermobility, recurrent dislocation, chronic pain and fatigue, hernias, prolapse and easy bruising with normal clotting tests. Management is multidisciplinary and supportive, with genetic testing and counselling where a type other than hypermobile is suspected.",
    advanced:
      "Fibrillar collagens are assembled as triple helices, so one mutant chain can spoil most of the fibrils (a dominant-negative effect), which explains dominant inheritance of structural collagen defects; enzyme defects in collagen processing tend to be recessive. The boundary between hypermobile EDS and hypermobility spectrum disorder is defined by criteria, not biology, and the reported links with postural tachycardia and functional gut symptoms are associations whose mechanism is not established.",
  },
  normal: {
    beginner:
      "Collagen is a strong, rope-like protein. It holds skin together, makes ligaments firm enough to steady joints, and reinforces the walls of blood vessels and hollow organs.",
    student:
      "Collagen chains are made as procollagen, hydroxylated (needing vitamin C), wound into a triple helix, secreted, trimmed and cross-linked into fibrils. Type I predominates in skin, bone and tendon; type III in vessels, bowel and uterus; type V regulates the diameter of type I fibrils.",
    advanced:
      "Tissue strength depends on fibril diameter, cross-linking and interaction with other matrix proteins such as tenascin-X, as well as on the collagen chains themselves.",
  },
  keyPoints: [
    "A group of inherited collagen disorders; most are autosomal dominant.",
    "Hypermobile type: commonest, clinical diagnosis, no genetic test.",
    "Vascular type (COL3A1): thin skin, visible veins, arterial or organ rupture in young adults.",
    "Easy bruising with a normal platelet count and clotting screen points to the vessel wall or skin.",
    "Beighton score measures generalised joint hypermobility out of 9.",
    "Physiotherapy and joint protection first; surgery heals poorly and often fails.",
  ],
  mechanism: [
    {
      id: "gene",
      kind: "trigger",
      label: "Inherited variant in a collagen or collagen-processing gene",
      why: {
        beginner: "A changed gene, usually passed on from one parent, alters the recipe for collagen.",
        student: "Usually autosomal dominant: COL5A1 or COL5A2 in classical EDS, COL3A1 in vascular EDS. No gene has been identified for hypermobile EDS. New variants also occur.",
      },
      claims: ["GEN-EDS-010"],
    },
    {
      id: "collagen",
      kind: "process",
      label: "Structurally weak or reduced collagen fibrils",
      from: [{ id: "gene", verb: "produces", type: "causes" }],
      predict: "Collagen is built from three chains wound together. If half the chains are abnormal, will half the fibrils be affected, or more?",
      why: {
        beginner: "The ropes of collagen are thinner, fewer or badly woven, so tissues stretch and tear more easily.",
        student: "Because each molecule has three chains, one abnormal chain disrupts most molecules (dominant-negative effect). Fibrils are irregular and tensile strength falls.",
      },
      claims: ["GEN-EDS-010"],
    },
    {
      id: "ligaments",
      kind: "process",
      label: "Lax ligaments and joint capsules",
      from: [{ id: "collagen", verb: "in joints gives", type: "causes" }],
      why: "Ligaments no longer limit the range of movement, so stability depends on muscle control.",
      claims: ["GEN-EDS-010"],
    },
    {
      id: "hypermobility",
      kind: "sign",
      label: "Generalised joint hypermobility",
      from: [{ id: "ligaments", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Joints bend well beyond the usual range, for example thumbs to the forearm or elbows bending backwards.",
        student: "Scored with the Beighton score (little fingers, thumbs, elbows, knees, and palms flat to the floor; maximum 9). Hypermobility alone is common and usually harmless.",
      },
      claims: ["GEN-EDS-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Recurrent dislocations, joint pain and fatigue",
      from: [{ id: "ligaments", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Unsteady joints slip out and soft tissues are strained again and again, which hurts and is tiring.",
        student: "Subluxation, repeated soft tissue injury and muscle overuse to stabilise joints cause chronic pain; deconditioning makes instability worse.",
      },
      claims: ["GEN-EDS-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Soft, hyperextensible skin with atrophic scars and easy bruising",
      from: [{ id: "collagen", verb: "in skin and small vessels gives", type: "causes" }],
      why: "The dermis stretches and splits with minor trauma, wounds gape and heal with wide, thin scars, and poorly supported capillaries tear.",
      claims: ["GEN-EDS-010"],
    },
    {
      id: "clotting",
      kind: "lab",
      label: "Normal platelet count and clotting screen despite bruising",
      from: [{ id: "skin", verb: "is investigated, showing", type: "reveals" }],
      why: {
        beginner: "The blood clots normally. The problem is the fragile tissue around the vessels, not the blood.",
        student: "Bleeding is from vessel and tissue fragility, so the full blood count, prothrombin time and activated partial thromboplastin time are normal.",
      },
      claims: ["GEN-EDS-010"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Arterial dissection or rupture, bowel or uterine rupture (vascular type)",
      from: [{ id: "collagen", verb: "when type III collagen is affected risks", type: "risk" }],
      why: {
        beginner: "In the rare vascular type, the walls of arteries and hollow organs can tear without warning.",
        student: "Type III collagen reinforces arteries, bowel and uterus. Medium-sized arteries can dissect or rupture without prior aneurysm; the sigmoid colon may perforate; pregnancy carries a risk of uterine and arterial rupture.",
      },
      claims: ["GEN-EDS-010"],
    },
  ],
  mindMap: [
    { label: "Main types", items: ["Hypermobile", "Classical", "Vascular", "Kyphoscoliotic (rare)"] },
    { label: "Joints", items: ["Hypermobility", "Dislocation", "Chronic pain", "Early osteoarthritis", "Flat feet"] },
    { label: "Skin", items: ["Hyperextensible", "Atrophic scars", "Easy bruising", "Poor wound healing", "Thin, translucent in vascular type"] },
    { label: "Other organs", items: ["Hernias", "Pelvic organ prolapse", "Mitral valve prolapse", "Arterial rupture", "Bowel perforation"] },
    { label: "Look-alikes", items: ["Marfan syndrome", "Benign hypermobility", "Osteogenesis imperfecta", "Bleeding disorder", "Non-accidental injury in a child"] },
  ],
  presentation: {
    symptoms: [
      { text: "Recurrent dislocation or subluxation with little force", node: "pain", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Widespread musculoskeletal pain and fatigue", node: "pain", presents: ["pain-management-acute-and-chronic", "fatigue"] },
      { text: "Easy bruising", node: "skin", presents: ["bruising"] },
      { text: "Sudden severe chest, abdominal or neck pain in a young adult with the vascular type", node: "rupture", presents: ["chest-pain", "abdominal-pain"] },
    ],
    signs: [
      { text: "High Beighton score", node: "hypermobility" },
      { text: "Skin that stretches easily and recoils; wide, thin 'cigarette paper' scars over knees and shins", node: "skin", presents: ["skin-lesion"] },
      { text: "Thin skin with visible veins over the chest, characteristic facial appearance (vascular type)", node: "rupture" },
      { text: "Hernias, flat feet, scoliosis", node: "collagen", presents: ["musculoskeletal-deformities", "lump-in-groin"] },
    ],
    labs: [
      { text: "Normal full blood count and clotting screen", node: "clotting" },
      { text: "Pathogenic variant in COL5A1, COL5A2 or COL3A1 in classical and vascular types; none in the hypermobile type", node: "gene", claims: ["GEN-EDS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment with Beighton score, skin examination and family history",
        shows: {
          beginner: "The diagnosis starts with the story and examination: how far joints bend, how the skin feels and scars, and who else in the family is affected.",
          student: "Generalised hypermobility plus systemic features of connective tissue fragility and a family history support hypermobile EDS once other connective tissue disorders are excluded. Look for features of the vascular type and of Marfan syndrome.",
        },
        node: "hypermobility",
        claims: ["GEN-EDS-020"],
      },
      { test: "Full blood count and clotting screen when bruising is prominent", shows: "Normal results make a bleeding disorder unlikely and point to tissue fragility.", node: "clotting", claims: ["GEN-EDS-020"] },
    ],
    confirmatory: [
      { test: "Echocardiogram where a murmur or features of a vascular or Marfan-like disorder are present", shows: "Mitral valve prolapse or aortic root dilatation.", node: "collagen", claims: ["GEN-EDS-020"] },
    ],
    definitive: [
      { test: "Referral to clinical genetics for molecular testing when a type other than hypermobile is suspected", shows: "Identifies the gene, confirms the type and allows testing of relatives. There is no confirmatory test for hypermobile EDS.", node: "gene", claims: ["GEN-EDS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Known or suspected vascular type with sudden severe pain: treat as possible arterial dissection or organ rupture, with urgent senior review and CT angiography; avoid unnecessary invasive arterial procedures", claims: ["GEN-EDS-020"] },
      { action: "Reduce acute dislocations gently with adequate analgesia", claims: ["GEN-EDS-020"] },
    ],
    firstLine: [
      { action: "Physiotherapy to build muscle strength, joint control and proprioception, with pacing of activity", claims: ["GEN-EDS-020"] },
      { action: "Occupational therapy, podiatry and joint protection advice; splints or braces for selected joints", claims: ["GEN-EDS-020"] },
      { action: "Pain management based on self-management and psychological support; avoid reliance on long-term opioids", claims: ["GEN-EDS-020"] },
    ],
    definitive: [
      { action: "Genetic counselling for the person and family, including discussion of inheritance and pregnancy", claims: ["GEN-EDS-020"] },
      { action: "Vascular type: specialist follow-up, blood pressure control, avoidance of contact sports and heavy straining, an emergency alert card, and high-risk obstetric care", claims: ["GEN-EDS-020"] },
    ],
    escalation: [
      { action: "Surgery only when clearly needed, with the team warned about fragile tissue, poor wound healing and the need for careful closure and longer suture retention", claims: ["GEN-EDS-020"] },
      { action: "Refer for specialist assessment of associated problems such as orthostatic intolerance, gut dysmotility symptoms or pelvic organ prolapse", claims: ["GEN-EDS-020"] },
    ],
  },
  reasoning: [
    { answer: "Collagen gives tensile strength to skin, ligaments, vessel walls and hollow organs." },
    { answer: "An inherited variant makes collagen fibrils weak, sparse or badly assembled." },
    { answer: "Ligaments are lax, skin stretches and scars poorly, small vessels tear, and in the vascular type arteries and organs can rupture." },
    { answer: "Hypermobile joints with dislocations and chronic pain, soft stretchy skin, atrophic scars and easy bruising, often with a family history." },
    { answer: "Benign joint hypermobility, Marfan syndrome, osteogenesis imperfecta, bleeding disorders, and in children non-accidental injury." },
    { answer: "Sudden chest, abdominal or neck pain, collapse, or stroke symptoms in someone with thin translucent skin or a family history of early vascular death." },
    { answer: "Stabilise joints with muscle rather than surgery, manage pain actively, identify the type, and counsel the family." },
    { answer: "Features of the vascular type, an aortic or valve abnormality, planned surgery and pregnancy all move care to specialists." },
  ],
  twist: {
    change: "A similar young woman has only mildly loose finger joints, but thin skin with veins clearly visible across her chest, and her father died suddenly at 38 from a ruptured artery. She is 10 weeks pregnant.",
    consequence: "This pattern suggests the vascular type rather than the hypermobile type. She needs urgent referral to clinical genetics and to a high-risk obstetric team, because pregnancy and delivery carry a risk of arterial and uterine rupture.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A patient with classical Ehlers-Danlos syndrome bruises easily but has a normal platelet count and clotting screen. Explain why.",
      prompt: "Where does haemostasis fail?",
      keyPoints: ["Collagen supports the skin and vessel walls", "Weak perivascular tissue lets capillaries tear with minor trauma", "Platelets and clotting factors are normal", "So routine haemostatic tests are normal"],
      model: "Bruising here is due to mechanical fragility of the skin and small vessels, which lack normal collagen support and tear with minor shear. Platelet number and the clotting cascade are unaffected, so the full blood count and clotting screen are normal.",
      rule: "Bruising with normal tests: think vessel wall and skin.",
    },
    q2: {
      kind: "recognition",
      stem: "A 28-year-old man with thin, translucent skin and a history of a spontaneous pneumothorax collapses with sudden abdominal pain. CT shows a ruptured splenic artery. His mother died of a bowel perforation at 40.",
      prompt: "Which inherited condition is most likely?",
      keyPoints: ["Arterial rupture in a young adult", "Thin translucent skin", "Family history of organ rupture", "Type III collagen defect, autosomal dominant"],
      model: "Vascular Ehlers-Danlos syndrome, caused by a COL3A1 variant affecting type III collagen. Arteries, bowel and uterus are fragile, and joint hypermobility may be slight.",
      answerLabel: "Vascular Ehlers-Danlos syndrome",
      rule: "Young adult, ruptured artery or bowel, thin skin: vascular EDS.",
    },
    q3: {
      kind: "discrimination",
      stem: "A tall 17-year-old with hypermobile joints is referred. He has long fingers, a high-arched palate, pectus excavatum and has been told his lens is displaced in one eye.",
      lead: "Which diagnosis best fits?",
      options: [
        { text: "Marfan syndrome", why: "Correct. Lens dislocation and a tall, long-limbed build point to a fibrillin disorder rather than a collagen disorder." },
        { text: "Hypermobile Ehlers-Danlos syndrome", why: "Explains the joints but not lens dislocation or the skeletal build.", errorType: "discrimination" },
        { text: "Classical Ehlers-Danlos syndrome", why: "Would show stretchy skin and atrophic scars, which are not described.", errorType: "discrimination" },
        { text: "Osteogenesis imperfecta", why: "Presents with fractures and blue sclerae.", errorType: "knowledge" },
        { text: "Benign joint hypermobility", why: "Does not explain the eye and skeletal findings.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Hypermobility is shared by several connective tissue disorders; the associated features tell them apart and decide who needs aortic imaging.",
      rule: "Hypermobility plus lens dislocation: Marfan syndrome.",
    },
    q4: {
      kind: "management",
      stem: "A 24-year-old woman with hypermobile Ehlers-Danlos syndrome has daily knee and shoulder pain and frequent subluxations. She asks about an operation to tighten her joints.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Physiotherapy-led strengthening and joint control programme", why: "Correct. Muscle control compensates for lax ligaments and is the basis of management." },
        { text: "Surgical stabilisation of both shoulders", why: "Tissue holds sutures poorly and results are often short-lived; reserved for selected cases.", errorType: "sequencing" },
        { text: "Long-term strong opioids", why: "Poor long-term benefit with clear harms in chronic pain.", errorType: "application" },
        { text: "Strict rest and immobilisation", why: "Deconditioning weakens the muscles that stabilise the joints.", errorType: "mechanism" },
        { text: "Long-term oral corticosteroids", why: "This is not an inflammatory condition, and steroids thin skin further.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Management is supportive: strengthening, pacing, joint protection and pain self-management.",
      rule: "Lax ligaments: strengthen the muscles.",
    },
    q5: {
      kind: "investigation",
      stem: "A 22-year-old has generalised joint hypermobility, chronic joint pain, soft skin and a mother with the same features. There are no features of the vascular or classical types, and her echocardiogram is normal.",
      lead: "How is hypermobile Ehlers-Danlos syndrome confirmed?",
      options: [
        { text: "Clinically, using diagnostic criteria", why: "Correct. No causative gene has been identified, so there is no laboratory test." },
        { text: "COL3A1 gene testing", why: "This tests for the vascular type.", errorType: "discrimination" },
        { text: "Skin biopsy in all cases", why: "Not required and not diagnostic for the hypermobile type.", errorType: "knowledge" },
        { text: "Serum collagen level", why: "No such routine diagnostic test exists.", errorType: "guessing" },
        { text: "MRI of affected joints", why: "May show injury but does not make the diagnosis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Hypermobile EDS is diagnosed on generalised hypermobility, systemic features, family history and exclusion of other connective tissue disorders.",
      rule: "Hypermobile type: clinical diagnosis only.",
    },
  },
  levels: {
    "Inherited variant in a collagen or collagen-processing gene": { beginner: "An inherited change in a collagen gene" },
    "Structurally weak or reduced collagen fibrils": { beginner: "The body's collagen ropes are weak" },
    "Lax ligaments and joint capsules": { beginner: "Loose ligaments around joints" },
    "Generalised joint hypermobility": { beginner: "Joints bend too far" },
    "Recurrent dislocations, joint pain and fatigue": { beginner: "Joints slip out, ache and tire" },
    "Soft, hyperextensible skin with atrophic scars and easy bruising": { beginner: "Stretchy skin, thin scars, easy bruises" },
    "Normal platelet count and clotting screen despite bruising": { beginner: "Blood clotting tests are normal" },
    "Arterial dissection or rupture, bowel or uterine rupture (vascular type)": { beginner: "In a rare type, arteries or organs can tear" },
  },
  enquiry: {
    opening: "The commonest type of Ehlers-Danlos syndrome is the only main type without a known gene.",
    questions: [
      {
        question: "Why has no gene been found for hypermobile Ehlers-Danlos syndrome when it clearly runs in families?",
        status: "unknown",
        answer: {
          beginner: "It may not be one condition. Several different gene changes, or many small ones acting together, could give the same loose joints, so searching for a single cause finds nothing consistent.",
          student: "Possible explanations are genetic heterogeneity (many different rare genes), polygenic inheritance of joint laxity with a threshold effect, and a diagnosis defined by clinical criteria that groups people with different biology.",
          advanced: "Joint hypermobility is a continuous trait influenced by age, sex and ancestry, so a criteria-based diagnosis sits on a spectrum. Individual families have been reported with candidate variants, but none accounts for more than a small fraction of cases, and no biomarker separates hypermobile EDS from hypermobility spectrum disorder.",
        },
        discriminate: "Sequencing large, carefully phenotyped families would show whether affected relatives share single rare variants (heterogeneity) or only an excess of common variants (polygenic).",
        limits: "Diagnostic criteria have changed over time, so older and newer cohorts are not directly comparable.",
        claims: ["GEN-EDS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GEN-EDS-010", text: "Collagen synthesis and tissue distribution of types I, III and V, dominant-negative effects of structural collagen variants, the genes for classical and vascular Ehlers-Danlos syndrome and the absence of a known gene for the hypermobile type, joint laxity and its consequences, skin hyperextensibility and atrophic scarring, bruising from tissue fragility with normal haemostatic tests, arterial, bowel and uterine rupture in the vascular type, the Beighton score, differential diagnosis, and uncertainty about the basis of hypermobile EDS. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEN-EDS-020", text: "Clinical diagnosis of the hypermobile type by criteria, blood count and clotting screen for bruising, echocardiography when indicated, referral to clinical genetics for molecular testing of other types, physiotherapy, occupational therapy and pain self-management as first-line care, caution with surgery, genetic counselling, specialist and obstetric care with lifestyle precautions in the vascular type, and emergency assessment of sudden pain in the vascular type. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
