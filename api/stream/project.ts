import type { BaseLine, PageId, StringLc, UnixTime } from "../../base.ts";
import type { ProjectUpdatesStreamEvent } from "../../stream-event.ts";

/** The response type of /api/stream/:projectname */
export interface Stream {
  /** The project name */
  projectName: string;
  /** The latest updates in the project */
  end: UnixTime;
  /** The page updates in the stream */
  pages: StreamPage[];
  /** The latest events in the project */
  events: ProjectUpdatesStreamEvent[];
}

/** A page update in the stream */
export interface StreamPage {
  /** ID of the page */
  id: PageId;
  /** The title of the page */
  title: string;
  /** The lines in the page */
  lines: BaseLine[];
  /** Icons in the page */
  iconsLc: StringLc[];
}
