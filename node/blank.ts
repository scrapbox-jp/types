import type { BracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Blank notation */
export interface Blank {
  type: "blank";

  /** Parse result */
  unit: BracketUnit;

  /** the same as `unit.content` */
  children: PlainText;
}
