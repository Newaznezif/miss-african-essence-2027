export const publicPages = {
  about: {
    title: "About the vision",
    description:
      "Miss African Essence 2027 is envisioned as a platform for African cultural expression. The official event description is awaiting confirmation.",
  },
  event: {
    title: "Event information",
    description: "The event date, venue and official programme will be published once confirmed.",
  },
  faq: {
    title: "Frequently asked questions",
    description: "Further information will be added as the event details are confirmed.",
  },
  delegates: {
    title: "Delegates",
    description: "Approved public delegate profiles will appear here when available.",
  },
  news: { title: "News", description: "Confirmed announcements will appear here when available." },
} as const;
export type PublicPageKey = keyof typeof publicPages;
