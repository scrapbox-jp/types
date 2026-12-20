import type { BracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** External link notation */
export interface UrlLink {
  type: "urlLink";

  /** Parse result */
  unit: UrlLinkUnit | UrlLinkWithTitleUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when the file is a file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as `unit.content` */
  children: PlainText;
}

export interface UrlLinkUnit extends BracketUnit {
  /** URL */
  link: `http${"s" | ""}://${string}`;

  content: `http${"s" | ""}://${string}`;
}

export interface UrlLinkWithTitleUnit extends BracketUnit {
  /** URL */
  link: `http${"s" | ""}://${string}`;

  /** title */
  title: string;

  /** space between `link` and `title` in `[link title]` */
  space: string;

  content: `${this["link"]}${string}` | `${string}${this["link"]}`;
}
