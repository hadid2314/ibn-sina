import { pancreatitisPlate, type Plate } from "./acute-pancreatitis";

/** Stage plates by topic slug. Only topics listed here get a /stages page. */
export const plates: Record<string, Plate> = {
  "acute-pancreatitis": pancreatitisPlate,
};
