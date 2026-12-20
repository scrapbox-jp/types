import type { Unit } from "./unit.ts";
import type { Node, NodeWithoutIndent } from "./node.ts";

/** Quote notation */
export interface Quote {
  type: "quote";

  /** Parse result */
  unit: QuoteUnit;

  /** nodes contained inside */
  children: Node | NodeWithoutIndent[];
}

export interface QuoteUnit extends Unit {
  /** quote symbol with following half-width space, containing 1 character */
  tag: ">" | "> ";
  whole: `${">" | "> "}${string}`;
}
