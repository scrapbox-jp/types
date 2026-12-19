import type { RelatedPage } from "../../../project/title.ts";
import type { Pagination } from "./pagination.ts";

/** the response type of /api/pages/v2/:projectname/:title/links1hop */
export interface Links1hopResponse {
  /** 1-hop neighboring pages */
  links1hop: Link1HopPage[];
  /** character count of the source page */
  charsCount: number;
  /** whether there are backlinks or icon references */
  hasBackLinksOrIcons: boolean;
  /** control tags */
  kcsControlTagsLc: string[];
  /** the name of the full-text search engine */
  searchBackend: string;
  /** synonyms */
  synonyms: string[];
  /** pagination info */
  pagination: Pagination;
}

/** a 1-hop neighboring page */
export type Link1HopPage = RelatedPage;
