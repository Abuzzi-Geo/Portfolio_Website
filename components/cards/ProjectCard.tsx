import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

/**
 * Purely presentational — takes a Project and renders it. Never
 * imports from data/ directly, so it stays reusable wherever a
 * project needs to be shown (homepage featured grid, /projects index).
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col justify-between gap-6 rounded-lg border border-border bg-surface p-6 transition-colors hover:border-border-strong motion-reduce:transition-none">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-medium tracking-tight text-foreground">
            <Link href={`/projects/${project.slug}`} className="focus:outline-none">
              <span className="absolute inset-0" aria-hidden="true" />
              {project.title}
            </Link>
          </h3>
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent motion-reduce:transition-none"
          />
        </div>
        <p className="text-sm leading-relaxed text-muted">
          {project.shortDescription}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.techStack.slice(0, 5).map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>

        {project.githubUrl ? (
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} repository on GitHub`}
            className="relative z-10 text-muted transition-colors hover:text-foreground motion-reduce:transition-none"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
