/** the response type of /api/embed-text/twitter */
export interface TweetInfo {
  /** Tweet body text */
  description?: string;

  /** Display name of the Tweet author */
  screenName: string;

  /** Images attached to the Tweet */
  images: string[];
}
