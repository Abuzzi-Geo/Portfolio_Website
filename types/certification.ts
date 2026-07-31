export interface Certification {
  name: string;
  issuer: string;
  /** Human-readable date, e.g. "March 2025" */
  date: string;
  credentialUrl?: string;
}
