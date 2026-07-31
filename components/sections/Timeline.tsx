import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedReveal } from "@/components/shared/AnimatedReveal";
import { experience } from "@/data/experience";

export function Timeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border py-24"
    >
      <Container narrow>
        <SectionHeading
          id="experience"
          index="04"
          eyebrow="experience"
          title="Work history"
        />

        {experience.length > 0 ? (
          <ol className="flex flex-col gap-10">
            {experience.map((entry, i) => (
              <AnimatedReveal as="li" key={`${entry.organization}-${entry.period}`} delay={i * 0.05}>
                <div className="flex flex-col gap-2 border-l-2 border-border pl-6">
                  <p className="font-mono text-xs tracking-widest text-muted">
                    {entry.period}
                  </p>
                  <h3 className="text-base font-medium text-foreground">
                    {entry.role} · {entry.organization}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                  {entry.highlights.length > 0 ? (
                    <ul className="mt-1 flex flex-col gap-1.5">
                      {entry.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-2 text-sm leading-relaxed text-muted"
                        >
                          <span className="text-accent" aria-hidden="true">
                            ›
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </AnimatedReveal>
            ))}
          </ol>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            Add entries to data/experience.ts to populate this section.
          </p>
        )}
      </Container>
    </section>
  );
}
