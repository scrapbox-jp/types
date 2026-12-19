import type { ProjectRelatedPage, RelatedPagesPagination } from "../title.ts";

/** the response type of /api/pages/v2/:projectname/:title/projectLinks1hop */
export interface ProjectLinks1hopResponse {
  /** external links */
  projectLinks1hop: ProjectRelatedPage[];
  /** pagination info */
  pagination: RelatedPagesPagination;
  /** the name of the full-text search engine */
  searchBackend?: string;
}
