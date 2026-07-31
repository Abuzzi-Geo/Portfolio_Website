import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { Divider } from "@/components/shared/Divider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { buildMetadata, projectJsonLd } from "@/lib/seo";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-renders every project slug at build time — no server lookups at request time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return buildMetadata({
      title: "Project not found",
      description: "This project could not be found.",
      path: `/projects/${slug}`,
    });
  }

  return buildMetadata({
    title: `${project.title} — Case Study`,
    description: project.seo.description,
    path: `/projects/${project.slug}`,
    ogImage: project.seo.ogImage,
  });
}

/** Renders a labeled list section (Features, Challenges, Lessons, Impact) — DRY across the four repeating blocks. */
function DetailList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-mono text-xs tracking-widest text-muted">
        {title}
      </h2>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-2 text-sm leading-relaxed text-muted"
          >
            <span className="text-accent" aria-hidden="true">
              ›
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const { detail } = project;

  return (
    <article className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd(project)),
        }}
      />

      <Container narrow>
        <Link
          href="/projects"
          className="mb-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground motion-reduce:transition-none"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All projects
        </Link>

        <header className="mb-10 flex flex-col gap-5">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          <p className="text-pretty text-base leading-relaxed text-muted">
            {project.shortDescription}
          </p>

          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.techStack.map((tech) => (
              <li key={tech}>
                <Badge variant="accent">{tech}</Badge>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl ? (
              <Button asChild size="sm">
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live demo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
            {project.githubUrl ? (
              <Button asChild size="sm" variant="outline">
                <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  Repository
                </Link>
              </Button>
            ) : null}
          </div>
        </header>

        <Divider className="mb-10" />

        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="font-mono text-xs tracking-widest text-muted">
              Overview
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {detail.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-xs tracking-widest text-muted">
                Problem
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {detail.problem}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-xs tracking-widest text-muted">
                Solution
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {detail.solution}
              </p>
            </div>
          </div>

          {detail.architectureDiagram ? (
            <div className="overflow-hidden rounded-lg border border-border">
              <Image
                src={detail.architectureDiagram}
                alt={`${project.title} architecture diagram`}
                width={1200}
                height={675}
                className="w-full"
              />
            </div>
          ) : null}

          <DetailList title="Features" items={detail.features} />
          <DetailList title="Challenges" items={detail.challenges} />
          <DetailList title="Lessons learned" items={detail.lessonsLearned} />
          <DetailList
            title="Engineering impact"
            items={detail.engineeringImpact}
          />

          {project.screenshots && project.screenshots.length > 0 ? (
            <div className="flex flex-col gap-4">
              <h2 className="font-mono text-xs tracking-widest text-muted">
                Screenshots
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((screenshot) => (
                  <div
                    key={screenshot.src}
                    className="overflow-hidden rounded-lg border border-border"
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={800}
                      height={500}
                      className="w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </article>
  );
}
