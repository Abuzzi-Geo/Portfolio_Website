export interface ProjectDetail {
  overview: string;
  problem: string;
  solution: string;
  /** Path under /public, or an external image URL, for an architecture diagram */
  architectureDiagram?: string;
  features: string[];
  challenges: string[];
  lessonsLearned: string[];
  /** Measurable engineering outcomes — described qualitatively if no hard metric exists. Never invented numbers. */
  engineeringImpact: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface Project {
  /** URL-safe unique identifier, used for /projects/[slug] */
  slug: string;
  title: string;
  shortDescription: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Included in the homepage featured-projects section when true */
  featured: boolean;
  detail: ProjectDetail;
  screenshots?: ProjectScreenshot[];
  seo: {
    description: string;
    ogImage?: string;
  };
}
