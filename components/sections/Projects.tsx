import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedReveal } from "@/components/shared/AnimatedReveal";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { projects } from "@/data/projects";

export function Projects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-24"
    >
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-14">
          <SectionHeading
            id="projects"
            index="03"
            eyebrow="projects"
            title="Featured work"
            className="mb-0 sm:mb-0"
          />
          <Link
            href="/projects"
            className="mb-1 flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground motion-reduce:transition-none"
          >
            View all projects
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featured.map((project, i) => (
              <AnimatedReveal key={project.slug} delay={i * 0.05}>
                <ProjectCard project={project} />
              </AnimatedReveal>
            ))}
          </div>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            Mark projects as <code className="font-mono">featured: true</code>{" "}
            in data/projects.ts to populate this section.
          </p>
        )}
      </Container>
    </section>
  );
}
