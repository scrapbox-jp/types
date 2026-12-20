import type { BracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Video embed */
export interface Video {
  type: "video";

  /** Parse result */
  unit: BracketUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when the file is a video file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as `unit.content` */
  children: PlainText;
}
