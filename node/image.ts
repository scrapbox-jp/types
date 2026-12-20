import type { BracketUnit, DoubleBracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Image notation */
export interface Image {
  type: "image";

  /** Parse result */
  unit: BracketUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when the file is an image file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as {@linkcode Unit.content} */
  children: PlainText;
}

/** Strong image notation */
export interface StrongImage {
  type: "strongImage";

  /** Parse result */
  unit: DoubleBracketUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when the file is an image file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as {@linkcode Unit.content} */
  children: PlainText;
}
