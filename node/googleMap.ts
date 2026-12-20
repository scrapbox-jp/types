import type { BracketUnit } from "./unit.ts";
import type { PlainText } from "./plainText.ts";

/** Location notation */
export interface GoogleMap {
  type: "location";

  /** Parse result */
  unit: GoogleMapUnit;

  /** the same as `unit.content` */
  children: PlainText;
}

declare const unit: GoogleMapUnit;

export interface GoogleMapUnit extends BracketUnit {
  /** Latitude */
  latitude: number;

  /** Longitude */
  longitude: number;

  /** Zoom level */
  zoom: number;

  /** Name of the location */
  title?: string;
  content:
    | `${"N" | "S"}${number},${"E" | "W"}${number}${`,Z${number}` | ""}`
    | `${"N" | "S"}${number},${"E" | "W"}${number}${
      | `,Z${number}`
      | ""} ${string}`
    | `${string} ${"N" | "S"}${number},${"E" | "W"}${number}${
      | `,Z${number}`
      | ""}`;
  whole: `[${this["content"]}]`;
}
