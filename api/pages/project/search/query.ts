import type { PageId } from "../../../../base.ts";

/** the response type of /api/pages/:projectname/search/query */
export interface SearchResult {
  /** Name of the searched project */
  projectName: string;

  /** search string */
  searchQuery: string;

  /** Search terms */
  query: SearchQuery;

  /** Maximum number of search results */
  limit: number;

  /** Number of search results */
  count: number;

  /** `true` if a title with exact match to the search string is found */
  existsExactTitleMatch: boolean;

  field: "title" | "helpfeels" | "lines";

  /** Name of the full-text search engine */
  backend: string;

  /** Pages found */
  pages: FoundPage[];
}

/** A page found by /api/pages/:projectname/search/query */
export interface FoundPage {
  id: PageId;

  /** page title */
  title: string;

  /** page thumbnail
   *
   * Is an empty string if absent
   */
  image: string;

  /** Terms from the search query that are contained in this page */
  words: string[];

  /** Lines matching the search query
   *
   * If only the title line matches, only the following line is included regardless of whether it contains the search terms
   */
  lines: string[];
}

/** Search query */
export interface SearchQuery {
  /** Terms used for AND search */
  words: string[];

  /** Terms used for NOT search */
  excludes: string[];
}
