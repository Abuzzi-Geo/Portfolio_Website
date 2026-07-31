import { TechIcon } from "@/components/shared/TechIcon";
import type { SkillCategory } from "@/types/skill";

interface SkillCardProps {
  category: SkillCategory;
}

export function SkillCard({ category }: SkillCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6">
      <h3 className="font-mono text-xs tracking-widest text-muted">
        {category.category}
      </h3>
      <ul className="flex flex-col gap-3">
        {category.skills.map((skill) => (
          <li
            key={skill.name}
            className="flex items-center gap-3 text-sm text-foreground"
          >
            <TechIcon
              name={skill.icon}
              className="h-4 w-4 shrink-0 text-accent"
            />
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
