import type { BracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Vimeo embed */
export interface Vimeo {
  type: "vimeo";

  /** Parse result */
  unit: VimeoUnit;

  /** the same as `unit.content` */
  children: PlainText;
}

export interface VimeoUnit extends BracketUnit {
  /** Vimeo video ID */
  videoId: string;

  params: { h?: string };
}
