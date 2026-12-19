import { assertType, type IsExact } from "@std/testing/types";
import type { CommitId, UserRef } from "../../../../base.ts";
import type { Stream, StreamPage } from "../../../stream/project.ts";
import type {
  NonPersistentPage,
  Page,
  PageBase,
  PersistentPage,
  RelatedPage,
} from "./title.ts";

assertType<IsExact<Extract<Page, { persistent: true }>, PersistentPage>>(true);
assertType<IsExact<Extract<Page, { persistent: false }>, NonPersistentPage>>(
  true,
);
assertType<IsExact<PersistentPage["commitId"], CommitId>>(true);
assertType<IsExact<PageBase["user"], UserRef | null>>(true);
assertType<IsExact<PageBase["users"], UserRef[]>>(true);
assertType<IsExact<RelatedPage["user"], UserRef | null>>(true);
assertType<IsExact<Stream["pages"], StreamPage[]>>(true);
