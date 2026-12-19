/**
 * Connection questions (branch point trial, gallstones only). Each asks the
 * learner to find which mechanism step branched into another condition.
 * Teaching drafts written 2026-12-19; they need clinical review and rest on
 * the gastro links in ./gastro.ts, whose textbook verification is pending.
 * Cases are fictional.
 */
export type ConnectionQuestion = {
  id: string;
  /** The condition whose mechanism the question is about. */
  from: string;
  route: "typical" | "atypical";
  stem: string;
  lead: string;
  options: { text: string; why: string }[];
  correct: number;
  /** Which link the answer rests on: step id and target slug in ./gastro.ts. */
  link: { step: string; to: string };
};

export const connectionQuestions: ConnectionQuestion[] = [
  {
    id: "gallstones-cq1",
    from: "gallstones",
    route: "typical",
    stem: "A 52-year-old woman with known gallstones has had three days of fever, right upper quadrant pain and yellowing of her eyes. Her urine is dark.",
    lead: "Which step in the gallstone mechanism has most likely branched off into a new condition?",
    options: [
      {
        text: "A stone stuck in the gallbladder's exit, inflaming the wall (acute cholecystitis)",
        why: "This explains fever and pain, but a stone confined to the gallbladder does not usually block the main bile duct, so it does not explain the jaundice and dark urine on its own.",
      },
      {
        text: "A stone in the common bile duct, with infection building behind it (acute cholangitis)",
        why: "Right. A duct stone blocks bile drainage (jaundice, dark urine) and static bile lets bacteria grow (fever). Pain, fever and jaundice together point to this branch.",
      },
      {
        text: "A stone at the ampulla, setting off acute pancreatitis",
        why: "Pancreatitis gives severe epigastric pain, often into the back. Jaundice can occur, but fever with right upper quadrant pain and jaundice fits the bile duct branch better.",
      },
      {
        text: "Biliary colic from a stone briefly blocking the gallbladder neck",
        why: "Colic is pain that settles within hours, without fever or jaundice. Three days of fever means a step further along the chain.",
      },
    ],
    correct: 1,
    link: { step: "cbd", to: "acute-cholangitis" },
  },
  {
    id: "gallstones-cq2",
    from: "gallstones",
    route: "atypical",
    stem: "A 79-year-old woman has had years of on-and-off pain under her right ribs. For two days she has had colicky central abdominal pain, vomiting and a swollen abdomen. She has had no previous gallbladder or bile duct procedures. Imaging shows air in the bile ducts and dilated small bowel.",
    lead: "Which route best explains both the air in the bile ducts and the blocked bowel?",
    options: [
      {
        text: "A stone in the common bile duct causing cholangitis",
        why: "This explains neither finding: a duct stone does not let air into the ducts or block the small bowel.",
      },
      {
        text: "A long-inflamed gallbladder eroding into the bowel, letting a large stone through to block the small bowel (gallstone ileus)",
        why: "Right. The fistula between gallbladder and bowel lets gas into the biliary tree, and the stone that passed through it impacts further down the small bowel. Rare, so easy to miss.",
      },
      {
        text: "Gallstone pancreatitis with a paralysed bowel",
        why: "Pancreatitis can slow the bowel, but it does not put air into the bile ducts.",
      },
      {
        text: "A bowel cancer causing large bowel obstruction",
        why: "A plausible cause of obstruction at this age, but it does not explain air in the bile ducts, and the long gallbladder history points elsewhere.",
      },
    ],
    correct: 1,
    link: { step: "cholecystitis", to: "intestinal-obstruction" },
  },
];

export const connectionQuestionsFor = (slug: string) => connectionQuestions.filter((q) => q.from === slug);
