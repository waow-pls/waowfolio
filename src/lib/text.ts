/** Truncate in the middle, matching the mockup wallet address: SOL_WALL…PLACEHOLDER */
export function truncateMiddle(
  value: string,
  start = 8,
  end = 11,
): string {
  if (value.length <= start + end + 1) return value;
  return `${value.slice(0, start)}…${value.slice(-end)}`;
}
