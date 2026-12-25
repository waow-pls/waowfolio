import type { GithubActivity } from "../lib/github";

/** Shown when the GitHub API fetch fails or returns no usable activity. */
export const githubPlaceholders: GithubActivity[] = [
  {
    repo: "placeholder-repo",
    message: "placeholder commit message 01",
    date: "placeholder date",
    placeholder: true,
  },
  {
    repo: "placeholder-repo",
    message: "placeholder commit message 02",
    date: "placeholder date",
    placeholder: true,
  },
  {
    repo: "placeholder-repo",
    message: "placeholder release v0.0.0",
    date: "placeholder date",
    placeholder: true,
  },
  {
    repo: "placeholder-repo",
    message: "placeholder commit message 03",
    date: "placeholder date",
    placeholder: true,
  },
];
