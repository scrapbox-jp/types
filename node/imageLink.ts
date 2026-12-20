import type { BracketUnit, DoubleBracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Image link notation */
export interface ImageLink {
  type: "imageLink";

  /** Parse result */
  unit: ImageLinkUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * Holds the ID when both {@linkcode ImageLinkUnit.image} and {@linkcode ImageLinkUnit.link} are files uploaded to Scrapbox
   */
  fileIds: [] | [string] | [string, string];

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when {@linkcode ImageLinkUnit.image} is a file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as {@linkcode ImageUnit.content} */
  children: PlainText;
}

/** Strong image link notation */
export interface StrongImageLink {
  type: "strongImageLink";

  /** Parse result */
  unit: StrongImageLinkUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * Holds the ID when both {@linkcode StrongImageLinkUnit.image} and {@linkcode StrongImageLinkUnit.link} are files uploaded to Scrapbox
   */
  fileIds: [] | [string] | [string, string];

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when {@linkcode StrongImageLinkUnit.image} is a file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as {@linkcode StrongImageUnit.content} */
  children: PlainText;
}

export interface ImageLinkUnit extends BracketUnit {
  /** Image URL */
  image: string;

  /** URL of the embedded link */
  link: string;
}

export interface StrongImageLinkUnit extends DoubleBracketUnit {
  /** Image URL */
  image: string;

  /** URL of the embedded link */
  link: string;
}
