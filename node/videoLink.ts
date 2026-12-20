import type { BracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Video embed with link */
export interface VideoLink {
  type: "videoLink";

  /** Parse result */
  unit: VideoLinkUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when the file is a file uploaded to Scrapbox
   */
  fileId?: string;

  /** ID of a file uploaded to Scrapbox
   *
   * Holds the ID when both {@linkcode VideoLinkUnit.video} and {@linkcode VideoLinkUnit.link} are files uploaded to Scrapbox
   */
  fileIds: [] | [string] | [string, string];

  /** the same as `unit.content` */
  children: PlainText;
}

export interface VideoLinkUnit extends BracketUnit {
  /** URL */
  link: string;
  /** video URL */
  video: string;
}
