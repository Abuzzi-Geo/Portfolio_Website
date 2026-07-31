import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="border-b border-border"
    >
      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-center gap-8 py-20">
        <p className="font-mono text-xs tracking-widest text-muted">
          <span className="text-accent">$</span> whoami
        </p>

        <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {profile.name}
          <span aria-hidden="true" className="text-accent">
            _
          </span>
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-muted">
          {profile.role}
          {/* {profile.tagline ? ` — ${profile.tagline}` : ""} */}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button asChild>
            <Link href="/projects">
              View projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          {profile.email ? (
            <Button asChild variant="outline">
              <Link href={`mailto:${profile.email}`}>Get in touch</Link>
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
