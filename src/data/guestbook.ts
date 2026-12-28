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
    message: "placeholder guestbook message 01",
    date: "placeholder date",
  },
  {
    name: "placeholder name 02",
    message: "placeholder guestbook message 02",
    date: "placeholder date",
  },
  {
    name: "placeholder name 03",
    message: "placeholder guestbook message 03",
    date: "placeholder date",
  },
];
