import type {
  CommitId,
  LineId,
  PageId,
  StringLc,
  UnixTime,
  UserId,
} from "../../../base.ts";
import type {
  ChangeLine,
  CharsCountChange,
  DeleteChange,
  DescriptionsChange,
  FilesChange,
  HelpFeelsChange,
  ImageChange,
  InfoboxDefinitionChange,
  InsertChange,
  LinesCountChange,
  PinChange,
} from "../../../change.ts";

/** the response type of /api/commits/:projectname/:pageid */
export interface CommitsResponse {
  /** Commits of the specified page */
  commits: Commit[];
}

/** An edit commit of a Scrapbox page */
export interface Commit {
  id: CommitId;

  /** ID of the previous commit
   *
   * Is `null` if it does not exist
   */
  parentId: CommitId | null;

  pageId: PageId;

  /** Commit author */
  userId: UserId;

  /** Commit timestamp */
  created: UnixTime;

  /** Changes */
  changes: Change[];

  /** Details unknown */
  kind: "page";
}
/** Changes to the page */
export type Change =
  | InsertChange
  | UpdateChange
  | DeleteChange
  | LinksChange
  | ProjectLinksChange
  | IconsChange
  | DescriptionsChange
  | ImageChange
  | FilesChange
  | HelpFeelsChange
  | InfoboxDefinitionChange
  | TitleChange
  | LinesCountChange
  | CharsCountChange
  | PinChange;

/** change that rewrites an existing line */
export interface UpdateChange {
  /** ID of the line to rewrite */
  _update: LineId;

  /** content changes of the line */
  lines: ChangeLine;
}

/** occurs when links in a page are changed */
export interface LinksChange {
  /** new links */
  links: string[];

  /** new links */
  linksLc: StringLc[];
}

/** occurs when project links in a page are changed */
export interface ProjectLinksChange {
  /** new links */
  projectLinks: string[];

  /** new links */
  projectLinksLc: StringLc[];
}

/** occurs when icons in a page are changed */
export interface IconsChange {
  /** new icons */
  icons: string[];

  /** new icons */
  iconsLc: StringLc[];
}

/** occurs when the title of a page is changed */
export interface TitleChange {
  /** new title */
  title: string;

  /** new title */
  titleLc: StringLc;
}
