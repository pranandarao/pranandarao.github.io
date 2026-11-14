export interface TimelineItem {
  /** Shown as the entry's label, e.g. "May 2023". */
  date: string;
  /** Optional heading shown above the description. */
  title?: string;
  description: string;
}

// Newest first.
export const timeline: TimelineItem[] = [
  {
    date: "October 2025",
    description: "After a re-org I was moved to the Heimdall Team",
  },
  {
    date: "December 2023",
    description: "Joined the DROID team",
  },
  {
    date: "May 2023",
    description: "Graduated with my Master's degree in Computer Engineering",
  },
  {
    date: "May–August 2022",
    description: "Interned at Amazon",
  },
  {
    date: "May 2022",
    description:
      "Graduated with my Bachelor's Degree with Honors in Computer Engineering with a minor in Mathematics",
  },
  {
    date: "May–August 2021",
    description: "Interned at Honda",
  },
  {
    date: "August 2019",
    description: "Started at Purdue",
  },
];
