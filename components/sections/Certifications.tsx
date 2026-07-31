import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedReveal } from "@/components/shared/AnimatedReveal";
import { CertificationCard } from "@/components/cards/CertificationCard";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-border py-24"
    >
      <Container>
        <SectionHeading
          id="certifications"
          index="05"
          eyebrow="certifications"
          title="Certifications"
        />

        {certifications.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {certifications.map((certification, i) => (
              <AnimatedReveal key={certification.name} delay={i * 0.05}>
                <CertificationCard certification={certification} />
              </AnimatedReveal>
            ))}
          </div>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            Add entries to data/certifications.ts to populate this section.
          </p>
        )}
      </Container>
    </section>
  );
}
