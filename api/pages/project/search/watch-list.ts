import type { ProjectId } from "../../../../base.ts";
import type { SearchQuery } from "./query.ts";

/** the response type of /api/projects/search/query and /api/projects/search/watch-list */
export interface ProjectSearchResult {
  /** search string */
  searchQuery: string;

  /** Search terms */
  query: SearchQuery;

  /** Projects found */
  projects: FoundProject[];
}

/** A project found by /api/projects/search/query or /api/projects/search/watch-list */
export interface FoundProject {
  _id: ProjectId;

  /** project name */
  name: string;

  /** Display name of the project */
  displayName: string;

  /** project favicon
   *
   * Is `null` or the property itself is absent when unavailable
   */
  image?: string | null;
}
