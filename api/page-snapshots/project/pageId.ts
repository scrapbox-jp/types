import type { PageId, UnixTime } from "../../../base.ts";

/** the response type of /api/page-snapshots/:projectname/:pageid */
export interface PageSnapshotList {
  pageId: PageId;

  /** List of timestamp IDs of the created snapshots */
  timestamps: SnapshotTimestamp[];
}

export interface SnapshotTimestamp {
  id: string;
  created: UnixTime;
}
