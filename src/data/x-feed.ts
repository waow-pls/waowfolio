/**
 * Local placeholder posts for the X feed window.
 * Replace this array with real posts later. Keep the same fields so the
 * homepage window does not need to change. Do not call the X API from here.
 */
export type XPost = {
  id: string;
  handle: string;
  date: string;
  text: string;
  placeholderLabel: string;
};

export const xFeedHandle = "@handle_placeholder";

export const xFeedPosts: XPost[] = [
  {
    id: "placeholder-post-01",
    handle: "@handle_placeholder",
    date: "placeholder date",
    text: "Placeholder post text goes here. Two lines of sample copy, clearly a placeholder.",
    placeholderLabel: "[placeholder post 01]",
  },
  {
    id: "placeholder-post-02",
    handle: "@handle_placeholder",
    date: "placeholder date",
    text: "Placeholder post text goes here, with a second line that wraps.",
    placeholderLabel: "[placeholder post 02]",
  },
  {
    id: "placeholder-post-03",
    handle: "@handle_placeholder",
    date: "placeholder date",
    text: "Placeholder post text goes here. Short placeholder.",
    placeholderLabel: "[placeholder post 03]",
  },
];
