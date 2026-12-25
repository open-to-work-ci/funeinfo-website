export type Country = {
  slug: string;
  name: string;
  location: string;
  mail: string;
  contact: string;
};

export type Expertise = { slug: string; title: string; summary: string };

export type JobSummary = {
  slug: string;
  category: string;
  title: string;
  /** Dernier jour visible (`AAAA-MM-JJ`). */
  deadline: string;
};

export type Job = JobSummary & {
  /** Sections optionnelles : une section absente n'est pas affichée. */
  missions?: string[];
  diploma?: string;
  durationAndLocation?: string;
  profile?: string;
};
