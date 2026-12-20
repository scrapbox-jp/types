import type { FoundPage, SearchResult } from "./query.ts";

/** the response type of /api/pages/:projectname/search/files */
export interface FileSearchResult
  extends Omit<SearchResult, "field" | "pages"> {
  /** Pages found */
  pages: FoundPageByFile[];
}

/** A page found by /api/pages/:projectname/search/files */
export interface FoundPageByFile extends FoundPage {
  file: string;
}
