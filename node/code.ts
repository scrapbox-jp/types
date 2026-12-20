import type { Unit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Code notation */
export interface Code {
  type: "code";

  /** Parse result */
  unit: CodeUnit;

  /** the same as `unit.content` */
  children: PlainText;
}

export interface CodeUnit extends Unit {
  content: string;
  whole: `\`${string}\``;
}
