import type { CatalogueEntry, Region } from "./types";

/**
 * Every gastroenterology condition and presentation in scope, taken from the
 * GMC MLA content map (read 2026-12-15 through the editor's own browser):
 * - Conditions: Appendix A, "Gastrointestinal tract" and "Liver pancreas
 *   biliary system", word for word.
 * - Presentations: Domain 5 does not map presentations to body systems, so the
 *   gastrointestinal selection below is ours (marked `ourGrouping`).
 *
 * Hooks are one plain sentence each. They are unreviewed teaching drafts.
 */

export const contentMapSource = {
  conditions:
    "https://www.gmc-uk.org/education/medical-licensing-assessment/mla-content-map/appendix-a-conditions-categorised-by-body-system",
  presentations:
    "https://www.gmc-uk.org/education/medical-licensing-assessment/mla-content-map/domain-5-patient-presentations",
  checked: "2026-12-15",
};

export const regions: { id: Region; label: string }[] = [
  { id: "oesophagus-stomach", label: "Oesophagus and stomach" },
  { id: "small-bowel", label: "Small bowel" },
  { id: "colon-rectum-anus", label: "Colon, rectum and anus" },
  { id: "liver", label: "Liver" },
  { id: "biliary-pancreas", label: "Gallbladder, bile ducts and pancreas" },
  { id: "whole-gut", label: "Whole gut and abdomen" },
];

export const regionLabel = (r: Region) => regions.find((x) => x.id === r)?.label ?? r;

const c = (e: Omit<CatalogueEntry, "kind">): CatalogueEntry => ({ ...e, kind: "condition" });
const p = (e: Omit<CatalogueEntry, "kind" | "ourGrouping">): CatalogueEntry => ({ ...e, kind: "presentation", ourGrouping: true });

export const catalogue: CatalogueEntry[] = [
  // Gastrointestinal tract (content map order)
  c({ slug: "anal-fissure", title: "Anal fissure", region: "colon-rectum-anus", icon: "anus", hook: "A tear in the anal lining that makes passing stool sharply painful.", related: ["perianal-symptoms", "constipation"] }),
  c({ slug: "appendicitis", title: "Appendicitis", region: "colon-rectum-anus", icon: "pain", hook: "A blocked, inflamed appendix: pain that moves from the centre to the right iliac fossa.", related: ["abdominal-pain"] }),
  c({ slug: "coeliac-disease", title: "Coeliac disease", region: "small-bowel", icon: "smallBowel", hook: "An immune reaction to gluten flattens the small bowel lining, so nutrients are lost.", related: ["malabsorption", "diarrhoea", "weight-loss"] }),
  c({ slug: "colorectal-cancer", title: "Colorectal cancer", region: "colon-rectum-anus", icon: "tumour", hook: "A malignant tumour of the large bowel that can bleed, obstruct or change bowel habit.", related: ["bowel-habit-change", "bleeding-per-rectum"] }),
  c({ slug: "constipation", title: "Constipation", region: "colon-rectum-anus", icon: "stool", hook: "Infrequent or difficult stools, from slow transit, outlet problems or a cause outside the gut.", related: ["constipation-presentation"] }),
  c({ slug: "diverticular-disease", title: "Diverticular disease and diverticulitis", short: "Diverticular disease", region: "colon-rectum-anus", icon: "colon", hook: "Pouches in the colon wall that can become inflamed, bleed or perforate.", related: ["abdominal-pain", "bleeding-per-rectum"] }),
  c({ slug: "gastric-cancer", title: "Gastric cancer", region: "oesophagus-stomach", icon: "tumour", hook: "A stomach malignancy that often declares itself late, with weight loss or anaemia.", related: ["weight-loss", "swallowing-problems"] }),
  c({ slug: "gi-bleeding", title: "Gastrointestinal bleeding (upper and lower GI bleeding)", short: "Gastrointestinal bleeding", region: "whole-gut", icon: "blood", hook: "Blood lost into the gut: where it starts decides what the patient sees and what you do first.", related: ["haematemesis", "melaena", "variceal-disease", "peptic-ulcer-disease"] }),
  c({ slug: "gi-perforation", title: "Gastrointestinal perforation", short: "Perforation", region: "whole-gut", icon: "pain", hook: "A hole through the gut wall lets contents into the peritoneum: sudden pain and a rigid abdomen.", related: ["peritonitis", "abdominal-pain"] }),
  c({ slug: "gord", title: "Gastro-oesophageal reflux disease (including Barrett oesophagus)", short: "Reflux disease and Barrett oesophagus", region: "oesophagus-stomach", icon: "oesophagus", hook: "Acid flows back into the oesophagus; long exposure can change its lining.", related: ["hiatus-hernia", "oesophageal-cancer"] }),
  c({ slug: "haemorrhoids", title: "Haemorrhoids", region: "colon-rectum-anus", icon: "anus", hook: "Swollen anal cushions that bleed bright red blood on the paper.", related: ["bleeding-per-rectum", "perianal-symptoms"] }),
  c({ slug: "hernias", title: "Hernias", region: "whole-gut", icon: "hernia", hook: "Contents push through a weak point in the abdominal wall; the danger is strangulation.", related: ["lump-in-groin", "intestinal-obstruction"] }),
  c({ slug: "hiatus-hernia", title: "Hiatus hernia", region: "oesophagus-stomach", icon: "hernia", hook: "Part of the stomach slides or rolls up through the diaphragm.", related: ["gord"] }),
  c({ slug: "infectious-colitis", title: "Infectious colitis (including Clostridium difficile)", short: "Infectious colitis", region: "colon-rectum-anus", icon: "microbe", hook: "Infection inflames the colon; after antibiotics, think of Clostridioides difficile.", related: ["diarrhoea", "toxic-megacolon"] }),
  c({ slug: "infectious-diarrhoea", title: "Infectious diarrhoea (including infective gastroenteritis)", short: "Infective gastroenteritis", region: "small-bowel", icon: "microbe", hook: "Toxins or invasion make the gut secrete more fluid than it can reabsorb.", related: ["diarrhoea", "vomiting"] }),
  c({ slug: "ibd", title: "Inflammatory bowel disease (including Crohn disease, ulcerative colitis)", short: "Inflammatory bowel disease", region: "colon-rectum-anus", icon: "colon", hook: "Chronic immune inflammation of the gut: continuous in ulcerative colitis, patchy in Crohn disease.", related: ["diarrhoea", "bleeding-per-rectum", "toxic-megacolon"] }),
  c({ slug: "intestinal-ischaemia", title: "Intestinal ischaemia", region: "whole-gut", icon: "blood", hook: "Too little blood reaches the bowel: pain out of proportion to what you can feel.", related: ["abdominal-pain"] }),
  c({ slug: "intestinal-obstruction", title: "Intestinal obstruction and ileus", short: "Obstruction and ileus", region: "whole-gut", icon: "obstruction", hook: "Contents cannot move forward, from a blockage or a bowel that has stopped moving.", related: ["abdominal-distension", "vomiting", "volvulus"] }),
  c({ slug: "ibs", title: "Irritable bowel syndrome", region: "colon-rectum-anus", icon: "colon", hook: "Recurring pain linked to bowel habit, with no structural disease to find.", related: ["bowel-habit-change", "abdominal-pain"] }),
  c({ slug: "malabsorption", title: "Malabsorption", region: "small-bowel", icon: "smallBowel", hook: "Food is eaten but not taken up: fatty stools, weight loss and deficiencies.", related: ["coeliac-disease", "chronic-pancreatitis"] }),
  c({ slug: "mallory-weiss-tear", title: "Mallory-Weiss tear", region: "oesophagus-stomach", icon: "vomit", hook: "Forceful retching tears the lining where oesophagus meets stomach.", related: ["haematemesis", "gi-bleeding"] }),
  c({ slug: "oesophageal-cancer", title: "Oesophageal cancer", region: "oesophagus-stomach", icon: "tumour", hook: "A tumour narrows the oesophagus: food sticks, first solids, then liquids.", related: ["swallowing-problems", "gord"] }),
  c({ slug: "peptic-ulcer-disease", title: "Peptic ulcer disease and gastritis", short: "Peptic ulcer and gastritis", region: "oesophagus-stomach", icon: "stomach", hook: "Acid wins against the stomach's defences, often because of Helicobacter pylori or NSAIDs.", related: ["gi-bleeding", "haematemesis", "melaena"] }),
  c({ slug: "perianal-abscess-fistula", title: "Perianal abscesses and fistulae", short: "Perianal abscess and fistula", region: "colon-rectum-anus", icon: "anus", hook: "An infected anal gland forms pus that may tunnel to the skin.", related: ["perianal-symptoms", "ibd"] }),
  c({ slug: "peritonitis", title: "Peritonitis", region: "whole-gut", icon: "pain", hook: "Inflammation of the lining of the abdomen: the patient lies still because moving hurts.", related: ["gi-perforation", "ascites"] }),
  c({ slug: "rectal-prolapse", title: "Rectal prolapse", region: "colon-rectum-anus", icon: "anus", hook: "The rectum slides out through the anus, often on straining.", related: ["rectal-prolapse-presentation"] }),
  c({ slug: "toxic-megacolon", title: "Toxic megacolon", region: "colon-rectum-anus", icon: "colon", hook: "A severely inflamed colon dilates and the patient becomes systemically unwell.", related: ["ibd", "infectious-colitis"] }),
  c({ slug: "variceal-disease", title: "Variceal disease (including oesophageal varices)", short: "Varices", region: "oesophagus-stomach", icon: "blood", hook: "High portal pressure opens thin-walled bypass veins that can bleed torrentially.", related: ["gi-bleeding", "chronic-liver-disease"] }),
  c({ slug: "volvulus", title: "Volvulus", region: "colon-rectum-anus", icon: "obstruction", hook: "A loop of bowel twists on itself, obstructing it and its blood supply.", related: ["intestinal-obstruction"] }),

  // Liver, pancreas and biliary system (content map order)
  c({ slug: "acute-cholangitis", title: "Acute cholangitis", region: "biliary-pancreas", icon: "gallbladder", hook: "Infection behind a blocked bile duct: fever, jaundice and right upper quadrant pain.", related: ["jaundice", "gallstones"] }),
  c({ slug: "acute-pancreatitis", title: "Acute pancreatitis", region: "biliary-pancreas", icon: "pancreas", hook: "Digestive enzymes switch on inside the pancreas and start to digest it.", related: ["abdominal-pain", "gallstones", "chronic-pancreatitis"] }),
  c({ slug: "alcohol-related-liver-disease", title: "Alcohol related liver disease", short: "Alcohol-related liver disease", region: "liver", icon: "liver", hook: "From fatty liver to hepatitis to cirrhosis, driven by alcohol.", related: ["chronic-liver-disease", "hepatitis"] }),
  c({ slug: "ascites", title: "Ascites (including spontaneous bacterial peritonitis)", short: "Ascites", region: "liver", icon: "fluid", hook: "Fluid collects in the peritoneal cavity; when it is infected, the patient can deteriorate quietly.", related: ["abdominal-distension", "chronic-liver-disease"] }),
  c({ slug: "cholecystitis", title: "Cholecystitis", region: "biliary-pancreas", icon: "gallbladder", hook: "A stone blocks the gallbladder outlet and its wall becomes inflamed.", related: ["gallstones", "abdominal-pain"] }),
  c({ slug: "chronic-liver-disease", title: "Chronic liver disease (including decompensation and cirrhosis of the liver)", short: "Chronic liver disease and cirrhosis", region: "liver", icon: "liver", hook: "Scarring slowly replaces liver cells; decompensation is when the reserve runs out.", related: ["ascites", "variceal-disease", "liver-failure"] }),
  c({ slug: "chronic-pancreatitis", title: "Chronic pancreatitis", region: "biliary-pancreas", icon: "pancreas", hook: "Repeated injury scars the pancreas: pain, fatty stools and diabetes.", related: ["acute-pancreatitis", "malabsorption"] }),
  c({ slug: "gallstones", title: "Gallstones and biliary colic", short: "Gallstones and biliary colic", region: "biliary-pancreas", icon: "gallbladder", hook: "Stones in the gallbladder cause pain when they press into its outlet.", related: ["cholecystitis", "acute-cholangitis", "acute-pancreatitis"] }),
  c({ slug: "hepatitis", title: "Hepatitis (including viral, autoimmune, alcoholic)", short: "Hepatitis", region: "liver", icon: "liver", hook: "Inflammation of liver cells, from viruses, autoimmunity, alcohol or drugs.", related: ["jaundice", "liver-failure"] }),
  c({ slug: "hepatocellular-carcinoma", title: "Hepatocellular carcinoma", region: "liver", icon: "tumour", hook: "A primary liver cancer that usually grows in a cirrhotic liver.", related: ["chronic-liver-disease"] }),
  c({ slug: "liver-abscess", title: "Liver abscess", region: "liver", icon: "microbe", hook: "A collection of pus in the liver: fever and right upper quadrant pain.", related: ["acute-cholangitis"] }),
  c({ slug: "liver-failure", title: "Liver failure", region: "liver", icon: "liver", hook: "The liver can no longer make, clear or detoxify: jaundice, bleeding and confusion.", related: ["hepatitis", "chronic-liver-disease", "jaundice"] }),
  c({ slug: "masld", title: "Metabolic dysfunction-associated steatotic liver disease (MASLD)", short: "MASLD (fatty liver)", region: "liver", icon: "liver", hook: "Fat builds up in the liver alongside obesity and insulin resistance.", related: ["chronic-liver-disease"] }),
  c({ slug: "pancreatic-cancer", title: "Pancreatic cancer", region: "biliary-pancreas", icon: "tumour", hook: "A tumour in the pancreatic head can block the bile duct: painless jaundice.", related: ["jaundice", "weight-loss"] }),

  // Presentations (our gastrointestinal selection from Domain 5)
  p({ slug: "abdominal-distension", title: "Abdominal distension", region: "whole-gut", icon: "fluid", hook: "A swollen abdomen: fat, fluid, flatus, faeces or a mass?", related: ["ascites", "intestinal-obstruction"] }),
  p({ slug: "abdominal-mass", title: "Abdominal mass", region: "whole-gut", icon: "lump", hook: "A lump you can feel: its position and movement suggest the organ it comes from.", related: ["colorectal-cancer", "organomegaly"] }),
  p({ slug: "abdominal-pain", title: "Abdominal pain (acute and chronic)", short: "Abdominal pain", region: "whole-gut", icon: "pain", hook: "Where it started, where it went and what it does with movement narrow the cause.", related: ["appendicitis", "acute-pancreatitis", "cholecystitis"] }),
  p({ slug: "bleeding-per-rectum", title: "Bleeding per rectum", region: "colon-rectum-anus", icon: "blood", hook: "Bright, dark or mixed in: the colour points to how far up the bleeding started.", related: ["haemorrhoids", "colorectal-cancer", "gi-bleeding"] }),
  p({ slug: "bowel-habit-change", title: "Bowel habit change", region: "colon-rectum-anus", icon: "stool", hook: "A new pattern in an adult needs a reason, and sometimes an urgent one.", related: ["colorectal-cancer", "ibs", "ibd"] }),
  p({ slug: "constipation-presentation", title: "Constipation", region: "colon-rectum-anus", icon: "stool", hook: "Hard or infrequent stools: look for red flags and causes outside the gut.", related: ["constipation"] }),
  p({ slug: "diarrhoea", title: "Diarrhoea", region: "small-bowel", icon: "stool", hook: "More water stays in the stool: is it secreted, drawn in by osmosis, or from inflammation?", related: ["infectious-diarrhoea", "ibd", "coeliac-disease"] }),
  p({ slug: "faecal-incontinence", title: "Faecal incontinence", region: "colon-rectum-anus", icon: "stool", hook: "Loss of control of stool, from sphincter, nerve or stool consistency problems.", related: ["rectal-prolapse"] }),
  p({ slug: "food-allergy-intolerance", title: "Food allergy and/or intolerance", short: "Food allergy or intolerance", region: "small-bowel", icon: "allergen", hook: "An immune reaction to a food is different from difficulty digesting it.", related: ["coeliac-disease"] }),
  p({ slug: "haematemesis", title: "Haematemesis", region: "oesophagus-stomach", icon: "vomit", hook: "Vomiting blood: assess and resuscitate before you name the cause.", related: ["gi-bleeding", "variceal-disease", "mallory-weiss-tear"] }),
  p({ slug: "jaundice", title: "Jaundice", region: "liver", icon: "eye", hook: "Bilirubin builds up: is too much made, is the liver failing, or is the drain blocked?", related: ["hepatitis", "gallstones", "pancreatic-cancer"] }),
  p({ slug: "lump-in-groin", title: "Lump in groin", region: "whole-gut", icon: "lump", hook: "Hernia, lymph node or vessel: a cough impulse helps you decide.", related: ["hernias"] }),
  p({ slug: "melaena", title: "Melaena", region: "oesophagus-stomach", icon: "stool", hook: "Black, sticky, foul stool: blood digested on its way from the upper gut.", related: ["gi-bleeding", "peptic-ulcer-disease"] }),
  p({ slug: "nausea", title: "Nausea", region: "whole-gut", icon: "nausea", hook: "The feeling before vomiting, with gut, brain, drug and metabolic causes.", related: ["vomiting"] }),
  p({ slug: "organomegaly", title: "Organomegaly", region: "liver", icon: "liver", hook: "An enlarged liver or spleen: congestion, infiltration or proliferation?", related: ["chronic-liver-disease", "abdominal-mass"] }),
  p({ slug: "perianal-symptoms", title: "Perianal symptoms", region: "colon-rectum-anus", icon: "anus", hook: "Pain, itch, swelling or discharge around the anus.", related: ["anal-fissure", "haemorrhoids", "perianal-abscess-fistula"] }),
  p({ slug: "rectal-prolapse-presentation", title: "Rectal prolapse", region: "colon-rectum-anus", icon: "anus", hook: "Something comes down from the back passage: rectum, haemorrhoid or polyp?", related: ["rectal-prolapse", "haemorrhoids"] }),
  p({ slug: "stool-colour-change", title: "Stool colour change", region: "whole-gut", icon: "stool", hook: "Pale, black or red: each colour traces back to bile, blood or diet.", related: ["melaena", "jaundice"] }),
  p({ slug: "swallowing-problems", title: "Swallowing problems", region: "oesophagus-stomach", icon: "swallow", hook: "Food sticks: solids first suggests a narrowing, solids and liquids together a motility problem.", related: ["oesophageal-cancer", "gord"] }),
  p({ slug: "vomiting", title: "Vomiting", region: "whole-gut", icon: "vomit", hook: "Forceful emptying of the stomach, with causes inside and far outside the gut.", related: ["intestinal-obstruction", "nausea"] }),
  p({ slug: "weight-loss", title: "Weight loss", region: "whole-gut", icon: "scale", hook: "Less intake, less absorption or more use: unintended loss needs an explanation.", related: ["malabsorption", "gastric-cancer", "pancreatic-cancer"] }),
];

export const getEntry = (slug: string) => catalogue.find((e) => e.slug === slug);
export const displayName = (e: CatalogueEntry) => e.short ?? e.title;
