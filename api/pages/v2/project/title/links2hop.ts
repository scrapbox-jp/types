import type { RelatedPage } from "../../../project/title.ts";
import type { Pagination } from "./pagination.ts";

/** the response type of /api/pages/v2/:projectname/:title/links2hop */
export interface Links2hopResponse {
  /** 2-hop neighboring pages */
  links2hop: Link2HopPage[];
  /** hidden headwords */
  hiddenHeadwordsLc: string[];
  /** the name of the full-text search engine */
  searchBackend?: string;
  /** synonyms */
  synonyms?: string[];
  /** pagination info */
  pagination: Pagination;
}

/** a 2-hop neighboring page */
export type Link2HopPage = RelatedPage;
