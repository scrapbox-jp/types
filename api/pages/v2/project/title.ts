import type {
  BaseLine,
  BasePage,
  CommitId,
  ProjectId,
  StringLc,
  UnixTime,
  UserId,
  UserRef,
} from "../../../../base.ts";
import type { SearchQuery } from "../../project/search/query.ts";

/** user information */
export interface User {
  id: UserId;

  /** user name */
  name: string;

  /** user display name */
  displayName: string;

  /** profile image URL */
  photo: string;
}

/** user detailed information */
export interface UserInfo extends User {
  /** user e-mail */
  email: string;

  /** login provider */
  provider: "google" | "microsoft" | "email";

  /** The settings for [Page list filter](https://scrapbox.io/shokai/Page_list_filter) */
  pageFilters: PageFilter[];

  /** The setting for [Translation mode (beta)](https://scrapbox.io/help-jp/Translation_mode_(beta)) */
  translation: TranslationSetting;

  /** creation time of the account */
  created: UnixTime;

  /** update time of the account */
  updated: UnixTime;
}

/** Setting for [Page list filter](https://scrapbox.io/shokai/Page_list_filter) */
export interface PageFilter {
  /** filter type */
  type: string;

  /** icon name to filter */
  value: string;
}

/** Setting for [Translation mode (beta)](https://scrapbox.io/help-jp/Translation_mode_(beta)) */
export interface TranslationSetting {
  /** User native language */
  nativeLanguage: string;

  /** The language that the user wants to translate any language into */
  to: string;
}

/**
 * Available languages you can use in [Translation mode (beta)](https://scrapbox.io/help-jp/Translation_mode_(beta))
 *
 * | language               | value   |
 * | ---------------------- | ------- |
 * | Arabic                 | `AR`    |
 * | Bulgarian              | `BG`    |
 * | Czech                  | `CS`    |
 * | Danish                 | `DA`    |
 * | German                 | `DE`    |
 * | Greek                  | `EL`    |
 * | English (British)      | `EN-GB` |
 * | English (American)     | `EN-US` |
 * | Spanish                | `ES`    |
 * | Estonian               | `ET`    |
 * | Finnish                | `FI`    |
 * | French                 | `FR`    |
 * | Hungarian              | `HU`    |
 * | Indonesian             | `ID`    |
 * | Italian                | `IT`    |
 * | Japanese               | `JA`    |
 * | Korean                 | `KO`    |
 * | Lithuanian             | `LT`    |
 * | Latvian                | `LV`    |
 * | Norwegian              | `NB`    |
 * | Dutch                  | `NL`    |
 * | Polish                 | `PL`    |
 * | Portuguese (Brazilian) | `PT-BR` |
 * | Portuguese (European)  | `PT-PT` |
 * | Romanian               | `RO`    |
 * | Russian                | `RU`    |
 * | Slovak                 | `SK`    |
 * | Slovenian              | `SL`    |
 * | Swedish                | `SV`    |
 * | Turkish                | `TR`    |
 * | Ukrainian              | `UK`    |
 * | Chinese (simplified)   | `ZH`    |
 */
export type TranslationLanguage =
  | "AR"
  | "BG"
  | "CS"
  | "DA"
  | "DE"
  | "EL"
  | "EN-GB"
  | "EN-US"
  | "ES"
  | "ET"
  | "FI"
  | "FR"
  | "HU"
  | "ID"
  | "IT"
  | "JA"
  | "KO"
  | "LT"
  | "LV"
  | "NB"
  | "NL"
  | "PL"
  | "PT-BR"
  | "PT-PT"
  | "RO"
  | "RU"
  | "SK"
  | "SL"
  | "SV"
  | "TR"
  | "UK"
  | "ZH";

/** fields common to all page JSON responses from /api/pages/v2/:projectname/:title
 *
 * `commitId`, `charsCount`, and `linesCount` only exist on persistent pages.
 */
export interface PageBase extends Omit<BasePage, "commitId"> {
  /** Last access time of the user who called the API.
   *
   * Telescope presumably uses this value to determine read/unread status
   */
  lastAccessed: UnixTime | null;

  /** Number of generated page histories
   *
   * Omitted in some projects
   */
  snapshotCount?: number;

  /** `false` for non-persistent page templates such as non-existent titles in private projects */
  persistent: boolean;

  /** Line information of the page */
  lines: BaseLine[];

  /** Links in the page */
  links: string[];

  /** Links in the page (lowercased) */
  linksLc: StringLc[];

  /** Links to external projects in the page */
  projectLinks: string[];

  /** Links to external projects in the page (lowercased) */
  projectLinksLc: StringLc[];

  /** Icons in the page */
  icons: string[];

  /** Icons in the page (lowercased) */
  iconsLc: StringLc[];

  helpfeels: string[];

  /** File IDs of files uploaded to scrapbox.io contained in the page */
  files: string[];

  /** Infobox definition. An empty array if there is no Infobox. */
  infoboxDefinition: string[];

  infoboxResult: InfoboxResult[];

  infoboxDisableLinks: string[];

  /** User who created the page */
  user: UserRef | null;

  /** User who last updated the page */
  lastUpdateUser: UserRef | null;

  /** Users who edited the page */
  users: UserRef[];
}

/** a persistent page that exists in the project */
export interface PersistentPage extends PageBase {
  persistent: true;

  /** latest edit commit id */
  commitId: CommitId;

  charsCount: number;

  linesCount: number;
}

/** a non-persistent page template returned for a non-existent title in a private project
 *
 * `id` and user fields may contain placeholder values.
 */
export interface NonPersistentPage extends PageBase {
  persistent: false;
}

/** page information returned by /api/pages/v2/:projectname/:title */
export type Page = PersistentPage | NonPersistentPage;

/** @deprecated Use {@linkcode Page} instead. v2 page JSON always has `infoboxDefinition` (an empty array when there is no infobox). */
export type PageWithInfoboxDefinition = Page;

/** @deprecated Use {@linkcode Page} instead. */
export type PageWithoutInfoboxDefinition = Page;

export interface InfoboxResult {
  title: string;

  infobox: Record<string, string>;

  hallucination: boolean;

  truncated: boolean;
}

/** related page metadata */
export interface RelatedPage extends
  Pick<
    BasePage,
    | "id"
    | "title"
    | "image"
    | "linked"
    | "pageRank"
    | "created"
    | "updated"
    | "accessed"
  > {
  /** page title */
  titleLc: StringLc;

  /** page thumbnail text
   *
   * omitted in some responses, such as links1hop for a page with an infobox
   */
  descriptions?: string[];

  /**
   * For links1hop: all links in the page (lowercased)
   *
   * For links2hop: links among all links in the page that are included in `Page.linksLc`
   */
  linksLc: StringLc[];

  infoboxDefinition?: string[];

  infoboxResult?: InfoboxResult[];

  infoboxDisableLinks?: string[];

  charsCount: number;

  /** User who created the page */
  user: UserRef | null;

  /** User who last updated the page */
  lastUpdateUser: UserRef | null;

  /** Users who edited the page */
  users: UserRef[];

  search?: SearchQuery;
}

/** Related pages in external projects */
export interface ProjectRelatedPage extends
  Pick<
    BasePage,
    | "id"
    | "title"
    | "image"
    | "descriptions"
    | "linked"
    | "updated"
    | "accessed"
  > {
  /** page title */
  titleLc: StringLc;

  created: UnixTime | null;

  /** project name */
  projectName: string;

  /** User who created the page */
  user: UserRef | null;

  /** User who last updated the page */
  lastUpdateUser: UserRef | null;

  /** Users who edited the page */
  users: UserRef[];
}

/** pagination information shared by page link APIs */
export interface RelatedPagesPagination {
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

/** query parameters for /api/pages/v2/:projectname/:title/links1hop, links2hop, and projectLinks1hop
 *
 * `search`, `op`, `followRename`, `perPage`, and `nextId` are used by links1hop and links2hop.
 * `projects` is used by projectLinks1hop.
 */
export interface RelatedPagesQueryParams {
  /** follow rename */
  followRename?: boolean;

  /** full-text search query */
  search?: string;

  /** search operator. `or` returns pages matching any word in `search`
   *
   * only `"or"` has been verified; other operators are not accepted
   */
  op?: "or";

  /** the maximum number of entries per page */
  perPage?: number;

  /** cursor id for the next page */
  nextId?: string;

  /** project ids to search for external links. specify multiple `projects` parameters */
  projects?: ProjectId[];
}
