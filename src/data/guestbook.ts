/**
 * Placeholder guestbook entries. There is no backend yet.
 * The homepage shows the first three; /guestbook can list more later.
 */
export type GuestbookEntry = {
  name: string;
  message: string;
  date: string;
};

export const guestbookEntries: GuestbookEntry[] = [
  {
    name: "placeholder name 01",
    message:
      "placeholder guestbook message, truncated so it stays on one line…",
    date: "placeholder date",
  },
  {
    name: "placeholder name 02",
    message:
      "placeholder guestbook message, truncated so it stays on one line…",
    date: "placeholder date",
  },
  {
    name: "placeholder name 03",
    message:
      "placeholder guestbook message, truncated so it stays on one line…",
    date: "placeholder date",
  },
];
