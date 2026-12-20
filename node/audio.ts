import type { BracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Audio embed */
export interface Audio {
  type: "audio";

  /** Parse result */
  unit: BracketUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when the file is an audio file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as `unit.content` */
  children: PlainText;
}
