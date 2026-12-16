/**
 * "How he learned: eight habits". Text supplied by the founding editor (2026-12-16),
 * lightly edited after a check against an English translation of the autobiography
 * and al-Juzjani's biography (A. J. Arberry, "Avicenna on Theology", read online
 * 2026-12-16). Changes from the editor's draft:
 * - Quotations are given as paraphrase, not in quotation marks, until each is
 *   checked word for word against Gohlman (1974). Editorial task.
 * - The al-Farabi book: Arberry's translation gives four dirhams; the draft said three.
 *   Shown as "a few dirhams" until the Gohlman wording is checked.
 * - "the Sultan" is now the Samanid ruler Nuh ibn Mansur, as the biography names him.
 * - "doors of treatment opened" is replaced by the sense Arberry gives: methods of
 *   treatment that came from practical experience.
 * - The line citing Scannell 2012, Bloom 2020 and others was removed: those papers are
 *   about the pace of scientific discovery and nothing on this page cited them.
 * The "use it today" lines are the editor's interpretation, not Ibn Sina's words.
 */
export type Habit = { title: string; hook: string; evidence: string; paraphrase?: string; today: string[] };

export const habits: Habit[] = [
  {
    title: "Learn from anyone who knows something",
    hook: "A vegetable seller, a tutor, visiting scholars",
    evidence:
      "His father sent him to a vegetable seller who used Indian arithmetic so he could learn it. He studied jurisprudence with Isma'il the Ascetic and logic with al-Natili, and listened to his father's discussions with visiting missionaries about the soul and the intellect.",
    today: ["Ask nurses, technicians and senior colleagues how they actually do things, not only lecturers.", "Keep a list of people who know one thing better than you."],
  },
  {
    title: "Outgrow the teacher, then go it alone",
    hook: "Self-study, with a guide for the hard parts",
    evidence:
      "Al-Natili taught him the straightforward parts of logic, and Ibn Sina went on alone. In Euclid they read the first few figures together and he solved the rest himself; with the Almagest, al-Natili told him to work the problems out alone and only checked his work.",
    today: ["Use teachers to get started and to get unstuck, not as your main source.", "Try every problem yourself first, and only then look at the worked solution."],
  },
  {
    title: "Re-read until it's yours",
    hook: "Forty readings of the Metaphysics",
    evidence:
      "He read Aristotle's Metaphysics more than forty times until he knew it by heart, and still did not understand it. A bookseller pressed on him a cheap copy of al-Farabi's book on the aims of the Metaphysics, sold for a few dirhams. Reading it, the meaning opened at once, and he gave alms to the poor in gratitude.",
    paraphrase: "In his own account: he had read it so often he knew it by heart, yet its purpose stayed closed to him.",
    today: [
      "Choose one core text and return to it on a schedule. Spaced repetition is one of the strongest findings in learning research.",
      "When re-reading stops helping, find a different explainer: another author or another angle. That was his al-Farabi moment.",
    ],
  },
  {
    title: "Map the logic of every argument",
    hook: "A personal file of premises",
    evidence:
      "As a student he kept files in which he set down, for every proof he studied, its premises in order, and then worked out what conclusions they could yield, checking each step until he was sure of it.",
    today: ["For each diagnosis or mechanism, write what evidence leads there and what would rule it out.", "Concept maps and 'because… therefore…' chains turn memorised facts into reasoning."],
  },
  {
    title: "Practise early on real cases",
    hook: "Treating patients at sixteen",
    evidence:
      "By about sixteen he was treating patients alongside his reading, and wrote that methods of treatment derived from practical experience opened up to him. Later, when the Samanid ruler Nuh ibn Mansur fell ill and his physicians failed, Ibn Sina was called in; afterwards he asked to use the royal library.",
    today: ["Pair every chapter with real cases: images, ward patients, case banks.", "When practice doesn't match the book, write the mismatch down. That is where learning starts."],
  },
  {
    title: "Work deep, and use sleep",
    hook: "Night study, the mosque and dreams",
    evidence:
      "He read and wrote late into the night by lamplight. When a problem defeated him he went to the mosque to pray, and he wrote that he would dream of the very problem he was working on and that many became clear to him in his sleep.",
    today: [
      "Work hard on a problem, then step away. Incubation and sleep help memory and insight.",
      "Keep a short 'stuck list' to look at before bed and again in the morning. (Skip his habit of a glass of wine to stay awake.)",
    ],
  },
  {
    title: "Write from memory, and teach",
    hook: "Fifty leaves a day without books",
    evidence:
      "According to al-Juzjani, he drafted parts of The Healing without any book at hand to consult, writing about fifty leaves a day. In the evenings he taught and dictated to students.",
    today: [
      "Before re-reading, write out everything you remember about the topic. Retrieval practice works better than re-reading alone.",
      "Teach it: explain it to a friend, record yourself, or write a one-page summary.",
    ],
  },
  {
    title: "Build systems, not notes",
    hook: "The Canon and The Healing",
    evidence:
      "His great contribution was organisation: The Canon of Medicine brings Greek, Persian and Indian medicine into one ordered system, from principles to medicines to diseases organ by organ. It is a synthesis more than a list of new findings.",
    today: [
      "Organise what you learn into a structure you keep adding to, such as a body-region map or a mechanism tree, rather than loose notes.",
      "Synthesis shows you the gaps and contradictions, and that is where discoveries come from.",
    ],
  },
];

export const habitSources = [
  "W. E. Gohlman, The Life of Ibn Sina (SUNY Press, 1974): the autobiography and al-Juzjani's biography. Wording on this page still to be checked against it.",
  "A. J. Arberry, Avicenna on Theology (John Murray, 1951; Hyperion reprint): an English translation of the autobiography, used for the check made on 2026-12-16.",
  "Ibn Sina, al-Qanun fi al-Tibb (The Canon of Medicine).",
  "D. Gutas, Avicenna and the Aristotelian Tradition (2nd ed., Brill, 2014).",
];
