import type { RelatedPage, RelatedPagesPagination } from "../title.ts";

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
  pagination: RelatedPagesPagination;
}

/** a 2-hop neighboring page */
export type Link2HopPage = RelatedPage;
