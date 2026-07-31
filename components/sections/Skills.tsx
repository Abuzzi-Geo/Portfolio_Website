import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedReveal } from "@/components/shared/AnimatedReveal";
import { SkillCard } from "@/components/cards/SkillCard";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border py-24"
    >
      <Container>
        <SectionHeading
          id="skills"
          index="02"
          eyebrow="skills.yaml"
          title="Core competencies"
          description="Grouped by domain rather than listed flat — each category reflects a distinct area of hands-on responsibility."
        />

        {skillCategories.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, i) => (
              <AnimatedReveal key={category.category} delay={i * 0.05}>
                <SkillCard category={category} />
              </AnimatedReveal>
            ))}
          </div>
        ) : (
          <p className="text-sm italic text-muted-foreground">
            Add categories to data/skills.ts to populate this section.
          </p>
        )}
      </Container>
    </section>
  );
}
