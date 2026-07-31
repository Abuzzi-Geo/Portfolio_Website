export interface ExperienceEntry {
  role: string;
  organization: string;
  /** Human-readable range, e.g. "2023 — Present" */
  period: string;
  summary: string;
  highlights: string[];
}
