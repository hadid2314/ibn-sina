import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cauda equina syndrome. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const caudaEquinaSyndrome: TopicPage = {
  slug: "cauda-equina-syndrome",
  vignette: {
    text:
      "A 41-year-old warehouse worker has had low back pain with pain down both legs for four days after lifting a heavy box. Since this morning he has felt numb 'down below' when wiping after opening his bowels, and he has not passed urine for ten hours although he does not feel the urge. On examination there is reduced pinprick sensation over the buttocks and perineum, and both ankle reflexes are absent.",
    question: "Why do the bladder and the skin around the anus go wrong together, and why is this an emergency?",
    reveal:
      "Cauda equina syndrome. A large central disc prolapse at the lower lumbar spine has compressed the bundle of sacral nerve roots below the end of the spinal cord. Those roots carry sensation from the saddle area and the nerve supply to the bladder, bowel and sexual organs. He needs an emergency MRI of the whole lumbosacral spine the same day and urgent surgical decompression if compression is confirmed, because function lost through delay may never return.",
  },
  summary: {
    beginner:
      "Below the waist, the spinal cord ends and the nerves continue down the spine as a bundle like a horse's tail. If something such as a slipped disc squashes this bundle, people can lose feeling around the bottom and genitals and lose control of the bladder and bowel. It is an emergency: a scan and an operation the same day give the best chance of recovery.",
    student:
      "Cauda equina syndrome (CES) is compression of the lumbosacral nerve roots below the conus medullaris, most often by a large central lumbar disc prolapse (commonly L4/5 or L5/S1). Red flags: bilateral sciatica, saddle (perianal or perineal) sensory loss, new bladder disturbance (reduced sensation, hesitancy, painless retention), bowel incontinence or loss of anal tone, and sexual dysfunction. Examine with digital rectal examination (DRE) and post-void bladder scan. Suspected CES needs emergency MRI and referral to the spinal surgical team; confirmed compression is treated by urgent decompression. Incomplete CES (CES-I, retained bladder control) has a better outcome than CES with retention (CES-R).",
    advanced:
      "The roots of the cauda equina are lower motor neurones with a poor collateral blood supply, which makes them vulnerable to sustained compression and venous congestion. Clinical red flags have modest sensitivity and specificity: many people with suspected CES have normal MRI, while early CES can be subtle, so a low threshold for imaging is standard. Outcome depends more on the stage at operation (incomplete versus retention) than on a fixed number of hours, although the timing debate is unresolved.",
  },
  normal: {
    beginner: "The spinal cord stops near the top of the lower back. Below it, a bundle of nerves runs down to the legs, bladder, bowel and the skin around the bottom.",
    student:
      "In adults the cord ends at the conus medullaris around L1 to L2. The cauda equina carries the L2 to S5 roots. S2 to S4 roots supply bladder detrusor (parasympathetic), external sphincters, perineal and perianal sensation and sexual function.",
    advanced: "Roots are bathed in cerebrospinal fluid in the thecal sac; nutrition is partly by diffusion, so compression impairs both axoplasmic flow and blood supply.",
  },
  keyPoints: [
    "Back pain plus bilateral sciatica, saddle numbness or new bladder or bowel change: suspect cauda equina syndrome.",
    "Painless urinary retention with overflow is a late sign.",
    "Emergency MRI of the lumbosacral spine; do not wait for retention to develop.",
    "Treatment of confirmed compression: urgent surgical decompression.",
    "Lower motor neurone pattern: reduced tone, reduced or absent reflexes, flexor plantars.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Large central disc prolapse, tumour, abscess or haematoma",
      why: {
        beginner: "Something takes up space in the lower spinal canal.",
        student: "Commonly a central L4/5 or L5/S1 disc; also metastases, epidural abscess, haematoma (anticoagulants, after procedures), spinal stenosis and trauma.",
      },
      claims: ["MSK-CES-010"],
    },
    {
      id: "compress",
      kind: "process",
      label: "Compression of the lumbosacral roots below the conus",
      from: [{ id: "cause", verb: "fills the canal and squeezes", type: "causes" }],
      why: {
        beginner: "The bundle of nerves is squashed against the bone.",
        student: "Many roots are compressed at once, often on both sides; ischaemia and venous congestion add to direct pressure.",
      },
      claims: ["MSK-CES-010"],
    },
    {
      id: "sacral",
      kind: "process",
      label: "S2 to S4 root dysfunction",
      from: [{ id: "compress", verb: "includes the central sacral roots, causing", type: "causes" }],
      predict: "The S2 to S4 roots lie centrally. Which functions will a central disc affect first?",
      why: {
        beginner: "The middle nerves in the bundle look after the bladder, bowel, sex and the skin around the bottom.",
        student: "Central sacral roots are hit by a central prolapse; they carry parasympathetic supply to the detrusor and somatic supply to sphincters and perineum.",
      },
      claims: ["MSK-CES-010"],
    },
    {
      id: "saddle",
      kind: "sign",
      label: "Saddle anaesthesia and reduced anal tone",
      from: [{ id: "sacral", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Numbness around the bottom and genitals; the back passage feels loose on examination.",
        student: "Perianal and perineal sensory loss, reduced anal squeeze and absent anal reflex on DRE.",
      },
      claims: ["MSK-CES-010"],
    },
    {
      id: "bladder",
      kind: "symptom",
      label: "Bladder dysfunction: reduced sensation, then painless retention",
      from: [{ id: "sacral", verb: "denervates the detrusor, causing", type: "causes" }],
      why: {
        beginner: "First it is hard to feel or start the stream; later the bladder fills without the urge and leaks.",
        student: "Hesitancy, poor stream, altered sensation, then painless retention with overflow incontinence (CES-R).",
      },
      claims: ["MSK-CES-010"],
    },
    {
      id: "legs",
      kind: "symptom",
      label: "Bilateral sciatica and lower motor neurone leg signs",
      from: [{ id: "compress", verb: "also affects the lumbar roots, causing", type: "causes" }],
      why: {
        beginner: "Pain, numbness or weakness in both legs, with reduced knee or ankle jerks.",
        student: "Root pain and dermatomal sensory loss, myotomal weakness, reduced or absent reflexes; flexor plantars (cord not involved).",
      },
      claims: ["MSK-CES-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI shows compression of the cauda equina",
      from: [{ id: "compress", verb: "is shown by", type: "reveals" }],
      why: "Emergency MRI of the lumbosacral spine shows the level and cause; a bladder scan showing a large residual volume supports retention.",
      claims: ["MSK-CES-020"],
    },
    {
      id: "permanent",
      kind: "complication",
      label: "Permanent bladder, bowel and sexual dysfunction",
      from: [{ id: "bladder", verb: "if decompression is delayed leads to", type: "risk" }],
      why: {
        beginner: "If the nerves are squashed too long they may never recover.",
        student: "Persistent incontinence or need for self-catheterisation, faecal incontinence, erectile dysfunction, chronic neuropathic pain; major medicolegal and psychological burden.",
      },
      claims: ["MSK-CES-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Central disc prolapse", "Metastatic spinal disease", "Epidural abscess", "Epidural haematoma", "Spinal stenosis", "Trauma"] },
    { label: "Red flags", items: ["Bilateral sciatica", "Saddle anaesthesia", "Bladder change or retention", "Bowel incontinence", "Sexual dysfunction"] },
    { label: "Examination", items: ["Lower limb neurology", "Perianal sensation", "DRE for anal tone", "Post-void bladder scan"] },
    { label: "Action", items: ["Emergency MRI", "Spinal surgical referral", "Urgent decompression", "Catheter if retention"] },
  ],
  presentation: {
    symptoms: [
      { text: "Low back pain with sciatica in one or both legs", node: "legs", presents: ["back-pain"], claims: ["MSK-CES-010"] },
      { text: "Numbness around the anus, perineum or genitals", node: "saddle", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Difficulty passing urine, loss of bladder sensation or incontinence", node: "bladder", presents: ["urinary-symptoms"] },
      { text: "Faecal incontinence or loss of awareness of bowel filling", node: "sacral", presents: ["faecal-incontinence"] },
      { text: "New erectile or sexual dysfunction", node: "sacral", presents: ["sexual-dysfunction"] },
    ],
    signs: [
      { text: "Reduced perianal and perineal pinprick sensation", node: "saddle" },
      { text: "Reduced anal tone and squeeze on DRE", node: "saddle" },
      { text: "Leg weakness with reduced or absent ankle reflexes", node: "legs", presents: ["limb-weakness"] },
      { text: "Palpable bladder in retention", node: "bladder" },
    ],
    labs: [
      { text: "Large post-void residual on bladder scan", node: "bladder" },
      { text: "MRI: compression of the cauda equina", node: "mri" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full neurological examination including perianal sensation and DRE",
        shows: {
          beginner: "Checks feeling around the bottom and how well the back passage squeezes.",
          student: "Saddle sensory loss, reduced anal tone and leg signs. A normal examination does not exclude early CES.",
        },
        node: "saddle",
        claims: ["MSK-CES-020"],
      },
      { test: "Post-void bladder scan", shows: "A large residual volume suggests retention.", node: "bladder", claims: ["MSK-CES-020"] },
    ],
    confirmatory: [
      { test: "Emergency MRI of the lumbosacral spine", shows: "Level, cause and degree of root compression. Arranged as an emergency, not routinely.", node: "mri", claims: ["MSK-CES-020"] },
    ],
    definitive: [
      { test: "Investigation of the underlying cause", shows: "Blood tests and cultures if abscess is suspected; staging if metastatic disease; clotting if haematoma.", node: "cause", claims: ["MSK-CES-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected CES: same-day emergency referral and emergency MRI; analgesia; catheterise if in retention", claims: ["MSK-CES-001", "MSK-CES-020"] },
    ],
    firstLine: [
      { action: "Confirmed compression from a disc: urgent surgical decompression (discectomy or laminectomy) by the spinal team", claims: ["MSK-CES-020"] },
    ],
    definitive: [
      { action: "Treat the cause: drainage and antibiotics for abscess, oncology pathway (steroids, radiotherapy or surgery) for metastatic compression, reversal of anticoagulation for haematoma", claims: ["MSK-CES-020"] },
    ],
    escalation: [
      { action: "Residual dysfunction: urology, bowel and sexual function services, self-catheterisation teaching, pain and psychological support; safety-net advice for anyone discharged after a normal scan", claims: ["MSK-CES-020"] },
    ],
  },
  reasoning: [
    { answer: "The cauda equina carries the lumbar and sacral roots, including those for bladder, bowel, perineal sensation and sexual function." },
    { answer: "A space-occupying lesion, usually a central disc, compresses many roots at once." },
    { answer: "Sacral root loss produces saddle anaesthesia and sphincter failure; lumbar roots give leg pain and weakness." },
    { answer: "Back pain with bilateral sciatica, saddle numbness and new bladder, bowel or sexual change." },
    { answer: "Simple sciatica, conus medullaris lesion, spinal cord compression, peripheral neuropathy, urinary retention from other causes (drugs, prostate)." },
    { answer: "Painless retention, faecal incontinence or loss of anal tone indicate established damage and the greatest urgency." },
    { answer: "Image immediately and decompress confirmed compression urgently to preserve function." },
    { answer: "The cause (abscess, tumour, haematoma) changes the definitive treatment; established retention worsens the prognosis." },
  ],
  twist: {
    change: "The same back pain and bilateral leg pain occur in a 68-year-old with known prostate cancer, and he has upgoing plantars and a sensory level on the trunk.",
    consequence: "Upper motor neurone signs and a sensory level point to compression of the spinal cord itself (metastatic spinal cord compression), not the cauda equina. Imaging covers the whole spine, and corticosteroids and an oncology pathway are added.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a central L5/S1 disc prolapse can cause painless urinary retention.",
      prompt: "Which roots lie centrally, and what do they supply?",
      keyPoints: ["Cauda equina below the conus", "Central disc compresses central sacral roots", "S2 to S4 parasympathetic supply to detrusor", "Detrusor fails and bladder sensation is lost", "Painless retention with overflow"],
      model: "Below the conus the sacral roots run centrally in the canal, so a central disc compresses them. S2 to S4 carry the parasympathetic supply to the detrusor and bladder sensation; when they fail the bladder neither contracts nor signals fullness, so it fills painlessly and overflows.",
      rule: "Central disc, central roots, silent bladder.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with a week of sciatica now has numbness when wiping and is passing urine less often without discomfort.",
      prompt: "What is the next step?",
      keyPoints: ["Saddle anaesthesia", "Bladder change", "Suspected cauda equina syndrome", "Emergency MRI and spinal referral"],
      model: "Suspect cauda equina syndrome: examine, scan the bladder and arrange an emergency MRI with same-day spinal surgical referral.",
      answerLabel: "Emergency MRI",
      rule: "Saddle numbness plus bladder change: scan today.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old with back pain and bilateral sciatica reports new difficulty starting his urine stream and reduced perianal sensation.",
      lead: "Which investigation is most appropriate?",
      options: [
        { text: "Emergency MRI of the lumbosacral spine", why: "Correct. MRI shows soft tissue compression of the roots." },
        { text: "Plain lumbar spine radiograph", why: "Does not show disc or root compression.", errorType: "knowledge" },
        { text: "Routine outpatient MRI", why: "The red flags make this an emergency.", errorType: "sequencing" },
        { text: "Urodynamic studies", why: "Delays diagnosis of a surgical emergency.", errorType: "application" },
        { text: "Nerve conduction studies", why: "Not used to diagnose acute root compression.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Suspected cauda equina syndrome needs emergency MRI.",
      rule: "Red flags in back pain: MRI now.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "Which finding best distinguishes cauda equina syndrome from spinal cord compression?",
      lead: "Choose one.",
      options: [
        { text: "Absent ankle reflexes with flexor plantars", why: "Correct. Lower motor neurone pattern from root compression." },
        { text: "Extensor plantars", why: "Upper motor neurone sign of cord compression.", errorType: "discrimination" },
        { text: "Back pain", why: "Present in both.", errorType: "discrimination" },
        { text: "Urinary retention", why: "Can occur in both.", errorType: "discrimination" },
        { text: "Sensory level on the trunk", why: "Points to cord compression.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The cauda equina consists of lower motor neurone roots, so tone and reflexes fall and plantars stay flexor.",
      rule: "Roots give LMN signs; cord gives UMN signs.",
    },
    q5: {
      kind: "management",
      stem: "MRI confirms a large central L4/5 disc prolapse compressing the cauda equina in a man with saddle anaesthesia and early bladder symptoms.",
      lead: "What is the definitive management?",
      options: [
        { text: "Urgent surgical decompression", why: "Correct. Relieves compression and gives the best chance of recovery." },
        { text: "Physiotherapy and review in six weeks", why: "Appropriate for simple sciatica, not CES.", errorType: "application" },
        { text: "Epidural steroid injection", why: "Does not decompress the roots.", errorType: "knowledge" },
        { text: "Wait until retention develops before operating", why: "Retention signals worse outcome; do not wait.", errorType: "sequencing" },
        { text: "Oral corticosteroids alone", why: "Used in metastatic cord compression, not disc CES.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Confirmed compressive CES from a disc is treated by urgent decompression.",
      rule: "Confirmed CES: decompress.",
      safetyCritical: true,
    },
  },
  levels: {
    "Large central disc prolapse, tumour, abscess or haematoma": { beginner: "Something fills the lower spine" },
    "Compression of the lumbosacral roots below the conus": { beginner: "The nerve bundle is squashed" },
    "S2 to S4 root dysfunction": { beginner: "Nerves to bladder, bowel and bottom stop working" },
    "Saddle anaesthesia and reduced anal tone": { beginner: "Numb bottom, loose back passage" },
    "Bladder dysfunction: reduced sensation, then painless retention": { beginner: "Bladder fills without feeling" },
    "Bilateral sciatica and lower motor neurone leg signs": { beginner: "Pain and weakness in both legs" },
    "MRI shows compression of the cauda equina": { beginner: "The scan shows the squeeze" },
    "Permanent bladder, bowel and sexual dysfunction": { beginner: "Damage can be lifelong" },
  },
  enquiry: {
    opening: "Surgeons agree that compression must be relieved quickly, but not on exactly how quickly.",
    questions: [
      {
        question: "Does operating within a fixed number of hours improve outcome, or does the stage at surgery matter more?",
        status: "debated",
        answer: {
          beginner: "Earlier is better, but how far the nerve damage has gone when the operation happens seems to matter most.",
          student: "Observational data suggest people operated on before retention (CES-I) do better than those with retention (CES-R). A strict time cut-off is harder to show because cases differ in speed of onset.",
          advanced: "Studies are retrospective, mix acute and slow-onset cases, and are confounded because the sickest are operated on fastest. Randomised trials are not ethically feasible.",
        },
        discriminate: "Comparing outcomes by time to surgery within patients matched for stage at presentation would separate timing from severity.",
        limits: "Small numbers, inconsistent definitions of CES and outcomes, and medicolegal pressures on reporting.",
        claims: ["MSK-CES-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-CES-010", text: "Anatomy of the conus medullaris and cauda equina; sacral root supply to bladder, bowel, perineum and sexual function; causes of compression; lower motor neurone pattern; CES-I versus CES-R and outcome; long-term complications; the debate on timing of decompression. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-CES-001", text: "NICE NG127: refer immediately, in line with local pathways, adults with severe low back pain radiating into the leg and new-onset disturbance of bladder, bowel or sexual function, or new perineal numbness, for assessment for cauda equina syndrome.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.3", review: "unreviewed" },
    { id: "MSK-CES-020", text: "Clinical red flags, examination including perianal sensation and DRE, post-void bladder scan, emergency MRI of the lumbosacral spine with same-day spinal referral, catheterisation for retention, urgent surgical decompression of confirmed compression, treatment of the cause, follow-up of residual dysfunction and safety-netting. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
