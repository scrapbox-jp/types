/** pagination information shared by page link APIs */
export interface Pagination {
  /** the maximum number of entries per page */
  perPage: number;

  /** the total number of entries */
  total: number;

  /** `true` if there are more pages */
  hasNext: boolean;

  /** cursor id for the next page. set to `null` if there are no more pages */
  nextId: string | null;

  /** `true` if the total number of entries exceeds `totalLimit` */
  totalExceedsLimit: boolean;

  /** upper limit of the total number of entries */
  totalLimit: number;
}
