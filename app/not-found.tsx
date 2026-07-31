import Link from "next/link";

import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] items-center py-24">
      <Container className="flex flex-col items-start gap-6">
        <p className="font-mono text-xs tracking-widest text-muted">
          <span className="text-accent">$</span> curl -I ./this-page
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          404 — Not found
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Button asChild>
          <Link href="/">Back to homepage</Link>
        </Button>
      </Container>
    </section>
  );
}
