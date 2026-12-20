import type { Unit } from "./unit.ts";

/** hashtag */
export interface HashTag {
  type: "hashTag";

  /** Parse result */
  unit: HashTagUnit;

  /** same as {@linkcode HashTagUnit.content} */
  children: `#${string}`;
}

export interface HashTagUnit extends Unit {
  /** page title */
  page: string;

  tag: "#";

  /** page title */
  get content(): string;

  /** raw text */
  get whole(): `#${string}`;
}
