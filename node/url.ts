import type { Unit } from "./unit.ts";

/** raw URL */
export interface Url {
  type: "url";
  /** Parse result */
  unit: UrlUnit;

  /** ID of a file uploaded to Scrapbox
   *
   * This property only exists when the file is a file uploaded to Scrapbox
   */
  fileId?: string;

  /** the same as `unit.content` */
  children: `http${"s" | ""}://${string}`;
}

export interface UrlUnit extends Unit {
  content: `http${"s" | ""}://${string}`;
  whole: `http${"s" | ""}://${string}`;
}
