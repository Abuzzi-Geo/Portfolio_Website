import type { Metadata } from "next";

import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedReveal } from "@/components/shared/AnimatedReveal";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";
import { profile } from "@/data/profile";

export const metadata: Metadata = buildMetadata({
  title: `Projects — ${profile.name}`,
  description: `Selected engineering projects by ${profile.name}, ${profile.role.toLowerCase()}.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="projects"
          title="All projects"
          description="Real infrastructure and automation work — architecture, trade-offs, and outcomes documented in each case study."
        />

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project, i) => (
              <AnimatedReveal key={project.slug} delay={i * 0.05}>
                <ProjectCard project={project} />
              </AnimatedReveal>
            ))}
          </div>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            Add entries to data/projects.ts to populate this page.
          </p>
        )}
      </Container>
    </section>
  );
}
