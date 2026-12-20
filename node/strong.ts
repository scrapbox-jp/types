import type { NodeInDecoration } from "./decoration.ts";
import type { DoubleBracketUnit } from "./unit.ts";

/** Strong notation */
export interface Strong {
  type: "strong";

  /** Parse result */
  unit: DoubleBracketUnit;

  /** Node contained inside */
  children: NodeInDecoration | NodeInDecoration[];
}
