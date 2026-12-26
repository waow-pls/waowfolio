import { GITHUB_USER } from "../config";

export type ContributionDay = {
  date: string;
  level: number;
  placeholder: boolean;
};

function placeholderCalendar(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const end = new Date("2026-12-26T00:00:00Z");

  for (let i = 83; i >= 0; i -= 1) {
    const date = new Date(end);
    date.setUTCDate(end.getUTCDate() - i);
    days.push({
      date: date.toISOString().slice(0, 10),
      level: 0,
      placeholder: true,
    });
  }

  return days;
}

function parseContributionDays(html: string): ContributionDay[] {
  const days: ContributionDay[] = [];
  const cells = html.matchAll(
    /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g,
  );

  for (const match of cells) {
    const tag = match[0];
    const date = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const level = Number(tag.match(/data-level="(\d+)"/)?.[1] ?? "0");
    if (!date) continue;
    days.push({
      date,
      level: Number.isFinite(level) ? level : 0,
      placeholder: false,
    });
  }

  return days;
}

/** Fetch the public GitHub contribution calendar at build time. */
export async function getContributionDays(): Promise<ContributionDay[]> {
  try {
    const response = await fetch(
      `https://github.com/users/${GITHUB_USER}/contributions`,
      {
        headers: { "User-Agent": "waowfolio-build" },
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) return placeholderCalendar();

    const days = parseContributionDays(await response.text());
    return days.length > 0 ? days : placeholderCalendar();
  } catch {
    return placeholderCalendar();
  }
}
