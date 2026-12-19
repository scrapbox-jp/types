import type { ProjectId } from "../../../../../base.ts";

/** query parameters for /api/pages/v2/:projectname/:title/links1hop and links2hop */
export interface RelatedPagesQuery {
  /** follow rename */
  followRename?: boolean;

  /** full-text search query */
  search?: string;

  /** search operator. `or` returns pages matching any word in `search` */
  op?: "or";

  /** the maximum number of entries per page */
  perPage?: number;

  /** cursor id for the next page */
  nextId?: string;

  /** project ids to search for external links. specify multiple `projects` parameters */
  projects?: ProjectId[];
}
