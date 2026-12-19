import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bites and stings: how animal and human bites, insect stings, tick bites and adder bites cause harm (wound infection,
 * local inflammation, allergy and anaphylaxis, envenoming and transmitted infection), and the first-hour approach.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const bitesAndStings: TopicPage = {
  slug: "bites-and-stings",
  vignette: {
    text:
      "A 34-year-old man comes to the emergency department the morning after a night out. There is a small wound over the knuckle of his right middle finger, which he says he cut on something. The knuckle is now red, swollen and very painful, and he cannot fully bend or straighten the finger. Temperature 37.9 °C, heart rate 98 per minute, blood pressure 128/76 mmHg.",
    question: "What is the most likely cause of this wound, and what must happen first?",
    reveal:
      "A closed-fist injury, where the knuckle struck someone's teeth: a human bite in all but name. Mouth bacteria are driven into the joint and tendon sheath, which lie only millimetres under the skin of a clenched fist, and the wound seals as the finger straightens. Pain on movement suggests the joint or tendon sheath is infected. He needs a radiograph (fracture, tooth fragment), blood tests, intravenous antibiotics that cover mouth flora, tetanus and blood-borne virus risk assessment, and urgent hand surgery review for washout.",
  },
  summary: {
    beginner:
      "Bites and stings hurt in a few different ways. Teeth push germs deep into the skin, so bites easily become infected. Stings inject venom that makes the skin red, swollen and sore. Some people are allergic to stings and can have a dangerous whole-body reaction. In the UK, a few bites can also pass on illnesses, such as Lyme disease from ticks, and adder bites can poison the body.",
    student:
      "Mammalian bites (dog, cat, human) inoculate mixed skin and mouth flora, including Pasteurella species (cats and dogs) and Eikenella corrodens (humans), with staphylococci, streptococci and anaerobes. Cat bites and bites over the hand, joints or tendons carry the highest infection risk. Hymenoptera (bee and wasp) stings cause local inflammation, large local reactions or immunoglobulin E (IgE)-mediated anaphylaxis. Assess ABCDE (airway, breathing, circulation, disability, exposure), irrigate and explore the wound, assess tetanus, rabies and blood-borne virus risk, give antibiotic prophylaxis to high-risk bites, and treat anaphylaxis with intramuscular adrenaline.",
    advanced:
      "Risk depends on the animal, the site and the host. Puncture wounds (cats) seal over a deep inoculum, and a clenched-fist injury carries bacteria into the metacarpophalangeal joint, so a trivial-looking wound can hide septic arthritis. Asplenia, immunosuppression, diabetes and cirrhosis raise the risk of overwhelming infection, notably Capnocytophaga canimorsus after dog bites. Rabies risk depends on the country and the animal (including bats in the UK), not on the size of the wound. A large local reaction to a sting does not reliably predict future anaphylaxis.",
  },
  normal: {
    beginner: "Intact skin keeps germs out, and the immune system clears the few that get through.",
    student:
      "The stratum corneum and skin flora resist invasion; tissue macrophages, complement and neutrophils clear small inocula. The IgE system normally tolerates environmental proteins; mast cells degranulate only when allergen cross-links specific IgE.",
    advanced: "Hand anatomy matters: the extensor tendon, joint capsule and synovial sheaths lie just under thin skin, with little soft tissue to contain infection.",
  },
  keyPoints: [
    "Bites over hands, joints, tendons and face, cat bites, human bites and deep punctures are high risk for infection.",
    "A knuckle wound after a fight is a human bite until proved otherwise.",
    "Irrigate, explore, debride; do not close high-risk puncture or hand wounds primarily.",
    "Check tetanus status, rabies risk (country, animal, bats) and blood-borne virus risk for human bites.",
    "Anaphylaxis after a sting: intramuscular adrenaline 0.5 mg (0.5 mL of 1 in 1000) in an adult, repeated after 5 minutes if needed.",
  ],
  mechanism: [
    {
      id: "breach",
      kind: "trigger",
      label: "Teeth or sting breach the skin and inject flora, venom or allergen",
      why: {
        beginner: "A bite or sting breaks the skin's barrier and leaves something behind: germs, venom or a protein the body may react to.",
        student: "Teeth crush and puncture tissue and inoculate oral and skin flora; insect and snake venoms deliver enzymes, amines and peptides; venom proteins can act as allergens.",
      },
      claims: ["SKP-BIT-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Inoculated mouth flora multiply in crushed tissue (bite infection)",
      from: [{ id: "breach", verb: "leads to", type: "causes" }],
      predict: "Why do cat bites become infected more often than dog bites, even though dog bites look worse?",
      why: {
        beginner: "Germs from the mouth are pushed deep into damaged skin, where they can grow.",
        student: "Devitalised tissue and deep punctures favour polymicrobial infection: Pasteurella (rapid onset, often within a day), Staphylococcus aureus, streptococci, anaerobes, and Eikenella in human bites.",
      },
      claims: ["SKP-BIT-010"],
    },
    {
      id: "local",
      kind: "process",
      label: "Venom triggers local inflammation (sting reaction)",
      from: [{ id: "breach", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Venom makes the skin around a sting red, hot, swollen and sore.",
        student: "Amines, peptides and enzymes in venom cause pain, vasodilatation and oedema. A large local reaction extends well beyond the sting over a day or two and settles over several days; it is not infection.",
      },
      claims: ["SKP-BIT-010"],
    },
    {
      id: "allergy",
      kind: "process",
      label: "Venom allergen cross-links IgE on sensitised mast cells",
      from: [{ id: "breach", verb: "in a sensitised person causes", type: "causes" }],
      why: {
        beginner: "In someone already allergic, the body overreacts to the sting all over, not just at the spot.",
        student: "Prior sensitisation produces venom-specific IgE; re-exposure triggers mast cell and basophil degranulation with histamine, tryptase and leukotriene release, causing vasodilatation, capillary leak and bronchospasm.",
      },
      claims: ["SKP-BIT-010"],
    },
    {
      id: "envenom",
      kind: "process",
      label: "Adder venom or tick-borne organism spreads beyond the site",
      from: [{ id: "breach", verb: "can lead to", type: "causes" }],
      why: {
        beginner: "Some bites put poison or germs into the blood that affect the whole body later.",
        student: "Adder (Vipera berus) envenoming causes progressive limb swelling, vomiting, hypotension and coagulopathy. Ticks can transmit Borrelia burgdorferi (Lyme disease), seen as erythema migrans days to weeks later. Rabies virus from an infected mammal travels along nerves.",
      },
      claims: ["SKP-BIT-010"],
    },
    {
      id: "cellulitis",
      kind: "sign",
      label: "Spreading redness, pain and pus around the bite; pain on moving a joint",
      from: [{ id: "infect", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "An infected bite gets redder, hotter, more painful and may leak pus.",
        student: "Cellulitis, abscess, lymphangitis; pain on passive movement, fusiform finger swelling and flexed posture suggest flexor tenosynovitis; pain on moving the joint suggests septic arthritis.",
      },
      claims: ["SKP-BIT-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Widespread hives, swelling, wheeze, stridor or faintness after a sting",
      from: [{ id: "allergy", verb: "produces", type: "causes" }],
      why: {
        beginner: "Itchy lumps all over, swollen lips or tongue, difficulty breathing or feeling faint are warning signs.",
        student: "Anaphylaxis: rapid onset of airway, breathing or circulation problems, usually with skin or mucosal changes. Skin features can be absent.",
      },
      claims: ["SKP-BIT-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised mast cell tryptase; raised inflammatory markers; radiograph showing tooth or fracture",
      from: [
        { id: "allergy", verb: "is confirmed by", type: "reveals" },
        { id: "infect", verb: "is assessed by", type: "reveals" },
      ],
      why: "Mast cell tryptase timed after the reaction supports anaphylaxis. White cell count and C-reactive protein rise with infection; a radiograph of a hand bite shows fractures, tooth fragments and joint involvement. Clotting studies detect adder venom coagulopathy.",
      claims: ["SKP-BIT-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Anaphylactic shock, septic arthritis or sepsis, rabies or tetanus",
      from: [
        { id: "allergy", verb: "can cause", type: "risk" },
        { id: "infect", verb: "can cause", type: "risk" },
        { id: "envenom", verb: "can cause", type: "risk" },
      ],
      why: "Anaphylaxis can obstruct the airway and cause cardiovascular collapse within minutes. Untreated hand infection destroys joints and tendons. Capnocytophaga sepsis can be fulminant in asplenic people. Rabies is almost always fatal once symptoms start, so prevention after exposure is everything.",
      claims: ["SKP-BIT-010"],
    },
  ],
  mindMap: [
    { label: "Mammalian bites", items: ["Dog", "Cat (deep punctures)", "Human, including closed-fist injury", "Bat (rabies risk)"] },
    { label: "Insects and arachnids", items: ["Bee and wasp stings", "Large local reaction", "Tick bite (Lyme disease)", "Mosquito and other insect bites"] },
    { label: "Venomous", items: ["Adder bite", "Marine stings (weever fish, jellyfish)"] },
    { label: "Allergic", items: ["Urticaria", "Angio-oedema", "Anaphylaxis"] },
    { label: "Red flags", items: ["Airway swelling, wheeze, hypotension", "Hand or joint wound", "Pain on moving a finger", "Asplenia or immunosuppression", "Bite abroad or by a bat", "Progressive swelling after adder bite"] },
    { label: "Key tests", items: ["Wound swab if infected", "Hand radiograph", "FBC and CRP", "Mast cell tryptase", "Clotting after adder bite", "Lyme serology only if no erythema migrans"] },
  ],
  presentation: {
    symptoms: [
      { text: "Animal, human or insect contact: what, where, when, and in which country", node: "breach" },
      { text: "Increasing pain, redness and swelling hours to days after a bite", node: "infect", presents: ["fever"] },
      { text: "Painful red swelling spreading beyond a sting over a day or two", node: "local", presents: ["allergy-allergic-reaction"] },
      { text: "Itch, lip or tongue swelling, breathlessness or faintness within minutes of a sting", node: "systemic", presents: ["anaphylaxis-presentation", "wheeze", "stridor"] },
      { text: "Expanding red ring rash days to weeks after a tick bite", node: "envenom", presents: ["skin-rash-acute-and-chronic"] },
    ],
    signs: [
      { text: "Puncture wounds, tissue loss, tendon or joint exposure; nerve and vascular function of the digit", node: "cellulitis", presents: ["skin-laceration-injury"] },
      { text: "Cellulitis, abscess, lymphangitis; fusiform finger swelling with pain on passive extension", node: "cellulitis", presents: ["swollen-limb-s"] },
      { text: "Urticaria, angio-oedema, wheeze, stridor, hypotension", node: "systemic", presents: ["shock-presentation"] },
      { text: "Limb swelling spreading from an adder bite, vomiting, hypotension", node: "envenom" },
    ],
    labs: [
      { text: "Raised white cell count and C-reactive protein with infection", node: "tests", claims: ["SKP-BIT-020"] },
      { text: "Mast cell tryptase after suspected anaphylaxis", node: "tests", claims: ["SKP-BIT-020"] },
      { text: "Prolonged clotting or low platelets after adder envenoming", node: "tests", claims: ["SKP-BIT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment and observations; examine the wound and the limb beyond it",
        shows: {
          beginner: "Checks for a dangerous allergic reaction or spreading infection first.",
          student: "Identifies anaphylaxis, sepsis and envenoming; maps depth, tendon, joint, nerve and vessel injury.",
        },
        node: "danger",
        claims: ["SKP-BIT-020"],
      },
      { test: "Radiograph of hand bites and closed-fist injuries", shows: "Fracture, tooth fragment, foreign body or gas in the tissues.", node: "tests", claims: ["SKP-BIT-020"] },
      { test: "FBC, CRP, blood cultures if systemically unwell; wound swab only if infected", shows: "Infection severity and organism to guide antibiotics.", node: "tests", claims: ["SKP-BIT-020"] },
    ],
    confirmatory: [
      { test: "Timed mast cell tryptase after suspected anaphylaxis", shows: "Supports mast cell activation; helps later allergy assessment.", node: "tests", claims: ["SKP-BIT-020"] },
      { test: "Clotting screen and FBC after an adder bite, repeated over the following hours", shows: "Coagulopathy and thrombocytopenia from systemic envenoming.", node: "envenom", claims: ["SKP-BIT-020"] },
    ],
    definitive: [
      { test: "Surgical exploration of high-risk hand wounds", shows: "Tendon, joint capsule and pus; allows washout.", node: "cellulitis", claims: ["SKP-BIT-020"] },
      { test: "Allergy clinic assessment after systemic sting reaction", shows: "Venom-specific IgE and suitability for venom immunotherapy.", node: "allergy", claims: ["SKP-BIT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Anaphylaxis: call for help, lie flat with legs raised (or sit if breathing is difficult), intramuscular adrenaline 0.5 mg in an adult into the anterolateral thigh, repeat after 5 minutes if no improvement, high-flow oxygen and IV fluid", claims: ["SKP-BIT-020"] },
      { action: "Wounds: encourage a fresh wound to bleed unless already bleeding freely, irrigate thoroughly with warm running water or saline, remove foreign material and debride devitalised tissue; elevate", claims: ["SKP-BIT-001"] },
      { action: "Adder bite: keep still, immobilise the limb, no tourniquet or incision; observe and seek toxicology advice", claims: ["SKP-BIT-020"] },
    ],
    firstLine: [
      { action: "3-day antibiotic prophylaxis for high-risk bites that broke the skin (cat, human, hand, foot, face, joint, deep puncture, immunocompromised host); treat an infected bite for 5 days, co-amoxiclav first line", claims: ["SKP-BIT-001", "SKP-BIT-020"] },
      { action: "Leave high-risk and puncture wounds open or loosely closed; facial wounds may be closed after cleaning", claims: ["SKP-BIT-020"] },
      { action: "Tetanus: give vaccine and immunoglobulin according to immunisation status and wound risk", claims: ["SKP-BIT-001", "SKP-BIT-020"] },
      { action: "Tick: remove with fine-tipped tweezers close to the skin; treat erythema migrans clinically with antibiotics without waiting for serology", claims: ["SKP-BIT-020"] },
    ],
    definitive: [
      { action: "Hand surgery washout for tenosynovitis, septic arthritis or closed-fist injury", claims: ["SKP-BIT-001", "SKP-BIT-020"] },
      { action: "Antivenom for systemic adder envenoming or progressive limb swelling, on specialist advice", claims: ["SKP-BIT-020"] },
      { action: "After systemic sting reaction: adrenaline auto-injectors with training, and referral to allergy services", claims: ["SKP-BIT-020"] },
    ],
    escalation: [
      { action: "Possible rabies exposure: urgent risk assessment with UK public health services for vaccine and immunoglobulin. Human bites: assess hepatitis B, hepatitis C and HIV risk. Children: consider supervision and safeguarding", claims: ["SKP-BIT-001", "SKP-BIT-020"] },
    ],
  },
  reasoning: [
    { answer: "Intact skin and innate immunity keep out flora; the IgE system normally ignores harmless proteins." },
    { answer: "Teeth inoculate mixed flora into crushed tissue; venom inflames locally; in sensitised people venom triggers mast cell degranulation; some bites transmit organisms or venom." },
    { answer: "Wound infection, tenosynovitis and septic arthritis, sepsis, anaphylaxis, envenoming coagulopathy, Lyme disease, tetanus and rabies." },
    { answer: "Wound and surrounding redness; spreading local swelling after a sting; minutes-onset urticaria, angio-oedema, wheeze or collapse; a later expanding rash after a tick." },
    { answer: "Common: uncomplicated bite wound, local sting reaction, large local reaction. Dangerous: anaphylaxis, hand infection after closed-fist injury, sepsis in asplenia, adder envenoming, rabies exposure abroad or from a bat." },
    { answer: "Airway swelling, wheeze or hypotension; pain on moving a finger or joint; systemic illness; immunosuppression; bites abroad; progressive limb swelling after an adder bite." },
    { answer: "Resuscitate anaphylaxis with adrenaline first; then clean, explore and debride; prevent infection where risk is high; prevent tetanus, rabies and blood-borne virus infection." },
    { answer: "Hand and joint involvement means surgery; systemic envenoming means antivenom; a systemic sting reaction means auto-injectors and allergy referral; host immunosuppression lowers the threshold for antibiotics." },
  ],
  twist: {
    change: "A 52-year-old woman who had her spleen removed years ago is bitten on the forearm by her dog and, 2 days later, has fever, confusion and a purpuric rash.",
    consequence: "Overwhelming sepsis, possibly Capnocytophaga canimorsus, must be assumed: blood cultures, immediate broad-spectrum intravenous antibiotics, fluid resuscitation and critical care review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a small wound over the knuckle after a punch to the mouth can cause severe infection of the joint.",
      prompt: "Think about the position of the hand at impact and where the tissues lie when the fist opens.",
      keyPoints: ["Clenched fist stretches thin skin over the joint", "Tooth penetrates to tendon and joint capsule", "Human mouth flora inoculated", "Tissues slide when fingers straighten, sealing the track", "Closed space favours infection"],
      model: "With the fist clenched, the skin, extensor tendon and joint capsule over the metacarpophalangeal joint are stretched thin and aligned, so a tooth can penetrate into the joint. Mouth bacteria, including anaerobes and Eikenella, are inoculated. When the hand opens the layers slide apart and seal the track, leaving a closed, poorly drained space where infection grows.",
      rule: "Knuckle wound after a fight: human bite into the joint.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old beekeeper is stung on the neck. Within 10 minutes he has widespread hives, a hoarse voice and wheeze. Blood pressure 82/50 mmHg.",
      prompt: "What is the diagnosis and the first drug?",
      keyPoints: ["Rapid onset after allergen", "Airway and breathing problem", "Hypotension", "Skin features", "Anaphylaxis: intramuscular adrenaline"],
      model: "Anaphylaxis to venom. Give intramuscular adrenaline 0.5 mg (1 in 1000) into the anterolateral thigh immediately, call for help, lie him flat, give oxygen and IV fluids, and repeat adrenaline after 5 minutes if not improving.",
      answerLabel: "Anaphylaxis",
      rule: "Airway, breathing or circulation plus allergen: adrenaline IM now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 25-year-old woman was stung on the forearm 36 hours ago. There is a 12 cm area of red, itchy, swollen skin around the sting. She is afebrile and well, with no lymphangitis.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Large local reaction", why: "Correct. Spreading itchy swelling peaking at 1 to 2 days, in a well patient, is the typical pattern." },
        { text: "Cellulitis", why: "Infection after a sting is uncommon; itch and early onset favour an inflammatory reaction.", errorType: "discrimination" },
        { text: "Anaphylaxis", why: "Needs airway, breathing or circulation involvement; this is confined to the limb.", errorType: "threshold" },
        { text: "Erythema migrans", why: "Follows a tick bite after days to weeks and expands slowly.", errorType: "knowledge" },
        { text: "Necrotising fasciitis", why: "Would cause severe pain out of proportion and systemic illness.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Large local reactions are common after insect stings and are treated with cold compresses, oral antihistamines and sometimes a short oral corticosteroid course; antibiotics are not needed without signs of infection.",
      rule: "Itchy, early, well: inflammation, not infection.",
    },
    q4: {
      kind: "investigation",
      stem: "A 19-year-old man has a small laceration over the head of the fourth metacarpal after a fight 12 hours ago. The knuckle is swollen and tender.",
      lead: "What is the most appropriate initial investigation?",
      options: [
        { text: "Radiograph of the hand", why: "Correct. Looks for a fracture, tooth fragment or joint involvement before surgical review." },
        { text: "Wound swab and wait for culture", why: "Swabs guide later antibiotics but do not change the urgent plan.", errorType: "sequencing" },
        { text: "Ultrasound of the forearm", why: "Wrong site and does not show bone or tooth fragments.", errorType: "application" },
        { text: "Serum urate", why: "Gout is not the issue after a penetrating injury.", errorType: "discrimination" },
        { text: "No investigation needed", why: "Closed-fist injuries often hide joint and bone damage.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Closed-fist injuries need a radiograph, antibiotics covering mouth flora and early hand surgery review.",
      rule: "Fight bite: film it and call hands.",
    },
    q5: {
      kind: "management",
      stem: "A 7-year-old girl is bitten on the hand by a neighbour's cat. There are two deep puncture wounds over the back of the hand. She is fully immunised and well.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Irrigate, leave the wounds open and give prophylactic antibiotics", why: "Correct. Cat bites to the hand are high risk because deep punctures seal over Pasteurella." },
        { text: "Suture the wounds and give no antibiotics", why: "Closing deep punctures traps bacteria; cat hand bites warrant prophylaxis.", errorType: "application" },
        { text: "Rabies vaccine and immunoglobulin", why: "A domestic cat in the UK is not a rabies risk; bats and bites abroad are.", errorType: "knowledge" },
        { text: "Reassure only, as the wounds are small", why: "Small punctures are the highest-risk wounds.", errorType: "threshold" },
        { text: "Topical antiseptic and review in a week", why: "Pasteurella infection develops within a day.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Cat bites are deep punctures with a high infection rate, especially on the hand: clean, do not close, give prophylaxis and safety-net.",
      rule: "Cat bite, hand: antibiotics, no stitches.",
      safetyCritical: true,
    },
  },
  levels: {
    "Teeth or sting breach the skin and inject flora, venom or allergen": { beginner: "A bite or sting breaks the skin" },
    "Inoculated mouth flora multiply in crushed tissue (bite infection)": { beginner: "Germs grow in the bite" },
    "Venom triggers local inflammation (sting reaction)": { beginner: "Venom makes the skin swell" },
    "Venom allergen cross-links IgE on sensitised mast cells": { beginner: "The body overreacts to the sting" },
    "Adder venom or tick-borne organism spreads beyond the site": { beginner: "Poison or germs spread further" },
    "Spreading redness, pain and pus around the bite; pain on moving a joint": { beginner: "The bite gets red, hot and sore" },
    "Widespread hives, swelling, wheeze, stridor or faintness after a sting": { beginner: "Hives, swelling and trouble breathing" },
    "Raised mast cell tryptase; raised inflammatory markers; radiograph showing tooth or fracture": { beginner: "Tests show allergy, infection or damage" },
    "Anaphylactic shock, septic arthritis or sepsis, rabies or tetanus": { beginner: "Some bites and stings can kill" },
  },
  enquiry: {
    opening: "Most people stung by a wasp get a sore lump. A few collapse within minutes. The sting is the same; the person is different.",
    questions: [
      {
        question: "Why do only some people stung by insects develop anaphylaxis?",
        status: "debated",
        answer: {
          beginner: "Some people's immune systems have learned to treat venom as a threat, but not everyone with this sensitivity reacts badly, and we cannot always tell who will.",
          student: "Venom-specific IgE is common in people who have never had a systemic reaction, so sensitisation alone does not predict anaphylaxis. Older age, cardiovascular disease, some medicines and mast cell disorders are associated with more severe reactions.",
          advanced: "Raised baseline serum tryptase, which can reflect clonal mast cell disease or hereditary alpha-tryptasaemia, is associated with severe venom reactions; the relative contributions of mast cell number, mediator release thresholds and cofactors remain unsettled.",
        },
        discriminate: "Does baseline tryptase or mast cell activation testing predict the next reaction better than history alone?",
        limits: "Severe reactions are rare and unpredictable, so studies are small and observational.",
        claims: ["SKP-BIT-010"],
      },
    ],
  },
  sources: [S.cksBites, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-BIT-010", text: "Barrier function of skin; microbiology of dog, cat and human bites (Pasteurella, Eikenella, staphylococci, streptococci, anaerobes, Capnocytophaga); anatomy of closed-fist injury; local venom effects and large local reactions; IgE-mediated anaphylaxis; adder envenoming; tick-borne Lyme disease; rabies; complications; determinants of venom anaphylaxis risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-BIT-001", text: "Human, cat and dog bites: infection risk when skin is broken (cellulitis, abscess, tenosynovitis, septic arthritis, osteomyelitis, sepsis); tetanus possible (very rare after human bites); rabies very rare in the UK (bats a risk), a concern after dog bites abroad. Document circumstances, examine the wound, and assess tetanus, blood-borne virus (human bites) and rabies (animal bites) risk. Remove foreign bodies, encourage a fresh wound to bleed, irrigate with warm running water or saline, consider debridement, analgesia; refer to emergency care if debridement or closure is needed. Prophylactic antibiotics for 3 days: human bite that has broken skin and drawn blood, involves high-risk areas or a person at risk of infection; cat bite that has broken skin and drawn blood or may be deep; dog or other pet bite that has drawn blood and penetrated deep tissue, caused significant damage, is contaminated, involves high-risk areas or a person at risk. Infected bite: 5 days, co-amoxiclav first line. Immediate infectious diseases advice if at risk of HIV or hepatitis B; consider tetanus and rabies prophylaxis.", source: "nice-cks-bites-human-animal", locator: "CKS Bites - human and animal: Summary", review: "unreviewed" },
    { id: "SKP-BIT-020", text: "ABCDE assessment; wound exploration, irrigation and debridement; radiograph of hand bites; FBC, CRP, blood cultures and swabs when infected; mast cell tryptase; clotting after adder bite; intramuscular adrenaline 0.5 mg in adults for anaphylaxis with repeat after 5 minutes; antibiotic prophylaxis for high-risk bites with co-amoxiclav first line; leaving high-risk wounds open; tetanus prophylaxis by status; tick removal and clinical treatment of erythema migrans; hand surgery washout; antivenom on specialist advice; adrenaline auto-injectors and allergy referral; rabies risk assessment with public health services; blood-borne virus assessment after human bites; safeguarding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
