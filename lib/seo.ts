import type { Metadata } from "next";

import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { profile } from "@/data/profile";
import type { Project } from "@/types/project";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

/**
 * Every route builds its metadata through this function so title
 * templates, canonical URLs, and Open Graph/Twitter defaults stay
 * consistent without being copy-pasted per page.
 */
export function buildMetadata({
  title,
  description,
  path,
  ogImage,
}: PageSeoOptions): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

/** JSON-LD Person schema, placed on the homepage. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    ...(profile.email ? { email: profile.email } : {}),
  };
}

/** JSON-LD SoftwareSourceCode schema for a single project detail page. */
export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.seo.description,
    author: { "@type": "Person", name: profile.name },
    codeRepository: project.githubUrl,
    programmingLanguage: project.techStack,
    url: `${SITE_URL}/projects/${project.slug}`,
  };
}
