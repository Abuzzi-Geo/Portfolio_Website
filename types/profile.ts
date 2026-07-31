export interface Profile {
  name: string;
  role: string;
  location?: string;
  /** One or two sentence hero statement */
  tagline: string;
  /** Longer narrative for the About section */
  summary: string;
  email?: string;
  resumeUrl?: string;
}
