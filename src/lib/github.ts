import { GITHUB_USER } from "../config";
import { githubPlaceholders } from "../data/github-placeholders";

export type GithubActivity = {
  repo: string;
  message: string;
  date: string;
  placeholder: boolean;
};

type GithubEvent = {
  type?: string;
  created_at?: string;
  repo?: { name?: string };
  payload?: {
    action?: string;
    ref?: string;
    ref_type?: string;
    description?: string;
    commits?: { message?: string }[];
    release?: { tag_name?: string; name?: string };
    pull_request?: { title?: string };
    issue?: { title?: string };
  };
};

function formatDate(iso: string | undefined): string {
  if (!iso) return "placeholder date";
  return iso.slice(0, 10);
}

function shortRepo(fullName: string | undefined): string {
  if (!fullName) return "unknown-repo";
  const parts = fullName.split("/");
  return parts[1] ?? fullName;
}

function describeEvent(event: GithubEvent): string | null {
  const payload = event.payload ?? {};

  switch (event.type) {
    case "PushEvent": {
      const first = payload.commits?.[0]?.message?.split("\n")[0]?.trim();
      return first || "pushed commits";
    }
    case "CreateEvent":
      return `created ${payload.ref_type ?? "ref"}${payload.ref ? ` ${payload.ref}` : ""}`;
    case "ReleaseEvent": {
      const tag = payload.release?.tag_name ?? payload.release?.name;
      return tag ? `release ${tag}` : "published a release";
    }
    case "PullRequestEvent":
      return payload.pull_request?.title
        ? `pull request: ${payload.pull_request.title}`
        : `pull request ${payload.action ?? ""}`.trim();
    case "IssuesEvent":
      return payload.issue?.title
        ? `issue: ${payload.issue.title}`
        : `issue ${payload.action ?? ""}`.trim();
    case "WatchEvent":
      return "starred repository";
    case "ForkEvent":
      return "forked repository";
    case "PublicEvent":
      return "made repository public";
    default:
      return event.type ? event.type.replace(/Event$/, "").toLowerCase() : null;
  }
}

function toActivity(event: GithubEvent): GithubActivity | null {
  const message = describeEvent(event);
  if (!message) return null;

  return {
    repo: shortRepo(event.repo?.name),
    message,
    date: formatDate(event.created_at),
    placeholder: false,
  };
}

/** Fetch recent public activity at build time. Falls back to labeled placeholders. */
export async function getGithubActivity(): Promise<GithubActivity[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/events/public?per_page=10`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "waowfolio-build",
        },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) return githubPlaceholders;

    const events = (await response.json()) as GithubEvent[];
    if (!Array.isArray(events) || events.length === 0) {
      return githubPlaceholders;
    }

    const items = events
      .map(toActivity)
      .filter((item): item is GithubActivity => item !== null)
      .slice(0, 4);

    return items.length > 0 ? items : githubPlaceholders;
  } catch {
    return githubPlaceholders;
  }
}
