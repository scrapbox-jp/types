import type { BracketUnit } from "./unit.ts";

/** Formula notation */
export interface Formula {
  type: "deco-formula";

  /** Parse result */
  unit: FormulaUnit;

  /** the same as `unit.content` */
  children: `$ ${string}`;
}

export interface FormulaUnit extends BracketUnit {
  /** KaTeX text
   *
   * The value of `content` with `$ ` removed
   */
  formula: string;

  content: `$ ${string}`;

  whole: `[$ ${string}]`;
}
