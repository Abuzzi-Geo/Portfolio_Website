import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedReveal } from "@/components/shared/AnimatedReveal";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24">
      <Container narrow>
        <AnimatedReveal>
          <SectionHeading
            id="about"
            index="01"
            eyebrow="about"
            title="Background"
          />
          {profile.summary ? (
            <p className="text-pretty text-base leading-relaxed text-muted">
              {profile.summary}
            </p>
          ) : (
            <p className="text-sm italic text-muted-foreground">
              Add a summary in data/profile.ts to populate this section.
            </p>
          )}
        </AnimatedReveal>
      </Container>
    </section>
  );
}
