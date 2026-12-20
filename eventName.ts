/** built-in UserScript events
 *
 * | Event | Description |
 * | ------ | ----------- |
 * | lines:changed | The text of the currently open page was changed |
 * | page:changed | Navigated to a different page |
 * | layout:changed | Navigated to a different type of page |
 * | project:changed | Navigated to a different project |
 * | infobox:changed | The infobox was updated |
 */
export type eventName =
  | "lines:changed"
  | "page:changed"
  | "layout:changed"
  | "project:changed"
  | "infobox:changed";
